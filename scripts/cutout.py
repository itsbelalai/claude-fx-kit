#!/usr/bin/env python3
"""The cutout step: separates the person from the background, once per video.

    python3 scripts/cutout.py                 # uses the video named in edit.json
    python3 scripts/cutout.py my-other.mp4    # or any video in public/

It writes, into public/cutout/:
  person.webm   the person alone on a transparent background (same length as your video)
  plate.jpg     the room without the person (used by Blow away)
  info.json     where the head is over time, so effects line up with you

Half of the effects need this (Pop out, Sticker, Orbit ring, Blow away, …). It runs on your computer, nothing is uploaded.
It uses Robust Video Matting (https://github.com/PeterL1n/RobustVideoMatting, GPL-3.0): the model file is downloaded
from its official release the first time. Needs: ffmpeg, and `pip install -r scripts/requirements.txt`.
Works best on a fixed camera (tripod or desk shot), one person in frame.
"""
import json, os, shutil, subprocess, sys, urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
PUBLIC, OUT = os.path.join(ROOT, "public"), os.path.join(ROOT, "public", "cutout")
MODEL_URL = "https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_mobilenetv3_fp32.onnx"
MODEL = os.path.join(ROOT, "scripts", "models", "rvm_mobilenetv3_fp32.onnx")
CW, CH = 1080, 1920                                               # the kit's canvas (9:16)


def need(cmd):
    if not shutil.which(cmd):
        sys.exit(f"{cmd} isn't installed. On a Mac: brew install {cmd}   (or ask Claude: \"install {cmd} for me\")")


def main():
    need("ffmpeg"); need("ffprobe")
    try:
        import numpy as np, onnxruntime as ort, cv2
    except ImportError:
        sys.exit("Missing Python packages. Run: pip3 install -r scripts/requirements.txt")

    name = sys.argv[1] if len(sys.argv) > 1 else json.load(open(os.path.join(ROOT, "edit.json")))["video"]
    src = os.path.join(PUBLIC, name)
    if not os.path.exists(src):
        sys.exit(f"Can't find public/{name}. Put your video in the public folder (and set \"video\" in edit.json).")
    os.makedirs(OUT, exist_ok=True)

    if not os.path.exists(MODEL):
        os.makedirs(os.path.dirname(MODEL), exist_ok=True)
        print("downloading the matting model (15 MB, once)…", flush=True)
        urllib.request.urlretrieve(MODEL_URL, MODEL + ".part"); os.replace(MODEL + ".part", MODEL)

    pr = json.loads(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,r_frame_rate:format=duration",
                                    "-of", "json", src], capture_output=True, text=True, check=True).stdout)
    st = pr["streams"][0]; w0, h0 = st["width"], st["height"]; num, den = map(float, st["r_frame_rate"].split("/")); fps = num / den
    duration = float(pr["format"]["duration"])
    # work at most 1080 px wide (same shape as the video), so it stays quick
    k = min(1.0, 1080 / w0); w, h = int(round(w0 * k / 2) * 2), int(round(h0 * k / 2) * 2)
    ratio = float(min(1.0, max(0.125, 512 / max(w, h))))

    print(f"cutting out {name}: {w}x{h}, {fps:.2f} fps, {duration:.1f} s. This takes a few minutes…", flush=True)
    sess = ort.InferenceSession(MODEL, providers=["CPUExecutionProvider"])
    rd = subprocess.Popen(["ffmpeg", "-v", "error", "-i", src, "-vf", f"scale={w}:{h}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    matte_path = os.path.join(OUT, "_matte.mp4")
    wr = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "gray", "-s", f"{w}x{h}", "-r", f"{fps}", "-i", "-",
                           "-c:v", "libx264", "-crf", "8", "-pix_fmt", "yuv420p", matte_path], stdin=subprocess.PIPE)
    rec = [np.zeros((1, 1, 1, 1), np.float32)] * 4
    dr = np.array([ratio], np.float32)
    n, total = 0, int(duration * fps)
    samples, mid_frame, mid_alpha = [], None, None
    every = max(1, int(round(fps / 2)))                           # head position twice a second
    s = max(CW / w, CH / h); ox, oy = (CW - w * s) / 2, (CH - h * s) / 2   # how the video sits on the canvas (cover)
    while True:
        buf = rd.stdout.read(w * h * 3)
        if len(buf) < w * h * 3: break
        frame = np.frombuffer(buf, np.uint8).reshape(h, w, 3)
        x = frame.transpose(2, 0, 1)[None].astype(np.float32) / 255
        fgr, pha, *rec = sess.run(None, {"src": x, "r1i": rec[0], "r2i": rec[1], "r3i": rec[2], "r4i": rec[3], "downsample_ratio": dr})
        a = (np.clip(pha[0, 0], 0, 1) * 255).astype(np.uint8)
        wr.stdin.write(a.tobytes())
        if n % every == 0:
            hd = head_of(a, s, ox, oy, np)
            if hd: samples.append({"t": round(n / fps, 2), **hd})
        if n == total // 2: mid_frame, mid_alpha = frame.copy(), a.copy()
        n += 1
        if n % 100 == 0: print(f"  {n}/{total} frames", flush=True)
    wr.stdin.close(); wr.wait(); rd.wait()
    if mid_frame is None: mid_frame, mid_alpha = frame.copy(), a.copy()

    print("writing person.webm…", flush=True)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", src, "-i", matte_path, "-filter_complex",
                    f"[0:v]scale={w}:{h}[v];[1:v]format=gray,boxblur=1:1[m];[v][m]alphamerge,format=yuva420p",
                    "-an", "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", "20", "-row-mt", "1", "-deadline", "good", "-cpu-used", "3",
                    "-auto-alt-ref", "0", os.path.join(OUT, "person.webm")], check=True)
    os.remove(matte_path)

    # the room without the person: fill the person's shape from the surroundings, then soften it
    bgr = cv2.cvtColor(mid_frame, cv2.COLOR_RGB2BGR)
    mask = cv2.dilate((mid_alpha > 20).astype(np.uint8) * 255, np.ones((41, 41), np.uint8))
    small = cv2.inpaint(cv2.resize(bgr, (w // 4, h // 4), interpolation=cv2.INTER_AREA), cv2.resize(mask, (w // 4, h // 4), interpolation=cv2.INTER_NEAREST), 12, cv2.INPAINT_TELEA)
    filled = cv2.GaussianBlur(cv2.resize(small, (w, h), interpolation=cv2.INTER_CUBIC), (0, 0), 6)
    plate = np.where(mask[..., None] > 0, filled, bgr)
    cv2.imwrite(os.path.join(OUT, "plate.jpg"), plate, [cv2.IMWRITE_JPEG_QUALITY, 92])

    if not samples: sys.exit("No person found in the video. The cutout needs one person clearly in frame.")
    info = {"video": name, "person": "cutout/person.webm", "plate": "cutout/plate.jpg", "fps": round(fps, 3), "heads": samples}
    json.dump(info, open(os.path.join(OUT, "info.json"), "w"), indent=1)
    print(f"done: {n} frames. public/cutout/person.webm, plate.jpg, info.json. Every effect can use the cutout now.")


def head_of(a, s, ox, oy, np):
    """head and body position in canvas pixels (1080x1920), from one alpha frame"""
    h, w = a.shape
    on = a > 128
    rows = np.nonzero(on[:, int(w * 0.2):int(w * 0.8)].any(axis=1))[0]
    if len(rows) == 0: return None
    top = int(rows[0])
    row = on[min(h - 1, top + int(150 / s))]                       # about a forehead down from the top of the hair
    xs = np.nonzero(row)[0]
    if len(xs) == 0: return None
    cols = np.nonzero(on.any(axis=0))[0]
    X = lambda v: round(v * s + ox); Y = lambda v: round(v * s + oy)
    return {"x": X((xs.min() + xs.max()) / 2), "y": Y(top) + 344, "top": Y(top), "w": round((xs.max() - xs.min()) * s),
            "box": [X(cols.min()), Y(top), X(cols.max()), Y(int(rows[-1]) if len(rows) else h)]}


if __name__ == "__main__":
    main()
