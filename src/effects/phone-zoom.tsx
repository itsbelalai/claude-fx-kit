/* PHONE ZOOM: a phone slides in next to the person, then the camera zooms into its screen until the app fills the frame.
   Use it for: app demos. Put a screenshot or screen recording in public/ and pass it as "screen"; without one a chat app is drawn. */
import React from "react";
import {AbsoluteFill, Img, OffthreadVideo, staticFile} from "remotion";
import {Video, display, io, lerp, ob, r01, ui, useFx} from "../kit";

export const meta = {id: "phone-zoom", name: "Phone zoom", duration: 2.6, cutout: false, use: "app demos",
  params: {screen: "image or video file in public/ shown on the phone (optional)", app: "app name on the built-in screen (default Claude)",
    message: "the chat bubble on the built-in screen"}};

const PW = 420, PH = 860;                                         // the phone, in canvas pixels, before the zoom
const Screen: React.FC = () => {
  const {p, t, accent} = useFx();
  const src = p.screen as string | undefined;
  if (src) return /\.(mp4|mov|webm)$/i.test(src)
    ? <OffthreadVideo src={staticFile(src)} muted style={{width: "100%", height: "100%", objectFit: "cover"}} />
    : <Img src={staticFile(src)} style={{width: "100%", height: "100%", objectFit: "cover"}} />;
  const typed = String(p.message ?? "Add a pop out at 0:01 and an orbit ring on the title");
  const n = Math.floor(r01(t, 0.3, 1.4, (x) => x) * typed.length);
  return (
    <div style={{width: "100%", height: "100%", background: "#141416", display: "flex", flexDirection: "column", padding: "70px 22px 26px", boxSizing: "border-box", gap: 16}}>
      <div style={{...ui, fontWeight: 800, fontSize: 30, color: "#fff", textAlign: "center"}}>{p.app ?? "Claude"}</div>
      <div style={{alignSelf: "flex-end", maxWidth: "82%", background: "#2A2B30", color: "#fff", ...ui, fontSize: 22, borderRadius: 20, padding: "12px 16px"}}>{typed.slice(0, n)}</div>
      {n >= typed.length && <div style={{alignSelf: "flex-start", maxWidth: "86%", color: "#ddd", ...ui, fontSize: 22, lineHeight: 1.35}}>
        <span style={{color: accent, ...display, fontSize: 22}}>✳ </span>Done. Both effects are on your timeline.
      </div>}
      <div style={{marginTop: "auto", height: 56, borderRadius: 28, background: "#232428", border: "1px solid #3a3b40"}} />
    </div>
  );
};

export default function PhoneZoom() {
  const {t, d} = useFx();
  const slide = r01(t, 0, 0.35, ob), zoom = r01(t, 0.38 * d, 0.72 * d, io), back = r01(t, d - 0.18, d, io);
  const z = zoom * (1 - back);
  const px = lerp(1400, 600, slide), py = 980;                    // phone centre
  const s = lerp(1, 1920 / PH * 1.02, z);                        // zoom until the screen covers the canvas
  const cx = lerp(px, 540, z), cy = py + (960 - py) * z;
  return (
    <AbsoluteFill>
      <Video style={{filter: `blur(${10 * z}px) brightness(${1 - 0.5 * z})`}} />
      <div style={{position: "absolute", left: cx - (PW * s) / 2, top: cy - (PH * s) / 2, width: PW * s, height: PH * s, transform: `rotate(${(1 - slide) * 12 + 6 * (1 - z) - 6 * (1 - slide)}deg)`,
        borderRadius: 64 * s, background: "#0b0b0c", padding: 14 * s, boxSizing: "border-box", boxShadow: `0 ${40 * (1 - z)}px 90px rgba(0,0,0,.6)`}}>
        <div style={{position: "relative", width: "100%", height: "100%", borderRadius: 52 * s, overflow: "hidden"}}>
          <div style={{position: "absolute", left: 0, top: 0, width: PW - 28, height: PH - 28, transform: `scale(${s})`, transformOrigin: "0 0"}}><Screen /></div>
          <div style={{position: "absolute", left: "50%", top: 14 * s, width: 120 * s, height: 34 * s, transform: "translateX(-50%)", borderRadius: 20 * s, background: "#000"}} />
        </div>
      </div>
    </AbsoluteFill>
  );
}
