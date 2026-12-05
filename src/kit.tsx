/* The shared toolbox every effect uses: the video, the cut-out person, timing helpers, fonts and colors.
   Every effect is drawn on a 1080 × 1920 (9:16) canvas. */
import React from "react";
import {Easing, Freeze, Img, OffthreadVideo, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig} from "remotion";

/* ---------- types ---------- */
export type Head = {x: number; y: number; top: number; w: number; box?: [number, number, number, number]};  // face centre x/y, top of the hair, head width, person box [x0, y0, x1, y1]
export type Cutout = {person: string; plate: string; heads: (Head & {t: number})[]} | null;
export type EffectEntry = {effect: string; at: number; duration?: number; [param: string]: any};
export type EditFile = {video: string; accent?: string; effects: EffectEntry[]};
export type KitProps = {edit: EditFile; cutout: Cutout; videoFrames: number};

export const W = 1080, H = 1920;
export const NIGHT = "#0A0A0D";
const DEFAULT_HEAD: Head = {x: 540, y: 640, top: 300, w: 400};

/* ---------- the whole video ---------- */
type KitValue = {video: string; cutout: Cutout; accent: string; videoFrames: number};
const KitCtx = React.createContext<KitValue>({video: "", cutout: null, accent: "#FF6A00", videoFrames: 1});
export const KitProvider: React.FC<{value: KitValue; children: React.ReactNode}> = ({value, children}) => <KitCtx.Provider value={value}>{children}</KitCtx.Provider>;

/* ---------- one effect on the timeline ---------- */
type FxValue = {start: number; at: number; d: number; params: EffectEntry};
const FxCtx = React.createContext<FxValue>({start: 0, at: 0, d: 1, params: {effect: "", at: 0}});
export const FxProvider: React.FC<{value: FxValue; children: React.ReactNode}> = ({value, children}) => <FxCtx.Provider value={value}>{children}</FxCtx.Provider>;

const headAt = (cutout: Cutout, t: number): Head => {
  if (!cutout || !cutout.heads?.length) return DEFAULT_HEAD;
  let best = cutout.heads[0];
  for (const h of cutout.heads) if (Math.abs(h.t - t) < Math.abs(best.t - t)) best = h;
  return best;
};

/* useFx(): everything an effect needs.
   t = seconds since the effect started, d = its length in seconds, p = its parameters from edit.json, head = where his head is. */
export const useFx = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const kit = React.useContext(KitCtx);
  const fx = React.useContext(FxCtx);
  return {t: frame / fps, f: frame, fps, d: fx.d, p: fx.params, head: headAt(kit.cutout, fx.at), accent: kit.accent, hasCutout: !!kit.cutout, start: fx.start};
};

/* ---------- media ---------- */
const FULL: React.CSSProperties = {position: "absolute", left: 0, top: 0, width: W, height: H, objectFit: "cover"};
const wrap = (start: number, frames: number) => (frames > 1 ? start % frames : start);

/* the video, in sync with the timeline (muted: the sound comes from the main video underneath) */
export const Video: React.FC<{style?: React.CSSProperties; offset?: number}> = ({style, offset = 0}) => {
  const kit = React.useContext(KitCtx); const fx = React.useContext(FxCtx);
  return <OffthreadVideo src={staticFile(kit.video)} startFrom={Math.max(0, wrap(fx.start + offset, kit.videoFrames))} muted style={{...FULL, ...style}} />;
};

/* the person on their own, with a transparent background (made by scripts/cutout.py) */
export const Person: React.FC<{style?: React.CSSProperties; offset?: number}> = ({style, offset = 0}) => {
  const kit = React.useContext(KitCtx); const fx = React.useContext(FxCtx);
  if (!kit.cutout) throw new Error(`The "${fx.params.effect}" effect needs the cut-out person. Run the cutout step first: python3 scripts/cutout.py`);
  return <OffthreadVideo src={staticFile(kit.cutout.person)} transparent startFrom={Math.max(0, wrap(fx.start + offset, kit.videoFrames))} muted style={{...FULL, ...style}} />;
};

/* the room without the person (made by scripts/cutout.py) */
export const Plate: React.FC<{style?: React.CSSProperties}> = ({style}) => {
  const kit = React.useContext(KitCtx); const fx = React.useContext(FxCtx);
  if (!kit.cutout) throw new Error(`The "${fx.params.effect}" effect needs the empty room. Run the cutout step first: python3 scripts/cutout.py`);
  return <Img src={staticFile(kit.cutout.plate)} style={{...FULL, ...style}} />;
};

/* freeze whatever is inside on one frame: `at` = seconds after the effect starts */
export const Frozen: React.FC<{at?: number; children: React.ReactNode}> = ({at = 0, children}) => {
  const {fps} = useVideoConfig();
  return <Freeze frame={Math.round(at * fps)}>{children}</Freeze>;
};

/* ---------- timing helpers ---------- */
export const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
export const oc = Easing.out(Easing.cubic), ob = Easing.out(Easing.back(1.7)), ic = Easing.in(Easing.cubic), io = Easing.inOut(Easing.cubic), iq = Easing.in(Easing.quad);
/* 0 → 1 between a and b seconds */
export const r01 = (t: number, a: number, b: number, e: (x: number) => number = oc) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});
/* fades in at the start and out at the end of the effect */
export const env = (t: number, d: number, din = 0.12, dout = 0.14) => Math.min(r01(t, 0, din), 1 - r01(t, d - dout, d, ic));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const rgba = (hex: string, a: number) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
/* a quick 0 → 1 → 0 bump between a and b seconds (for punches) */
export const interpolateKick = (t: number, a: number, b: number) => (t < a || t > b ? 0 : Math.sin(((t - a) / (b - a)) * Math.PI));
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---------- fonts (Archivo, SIL Open Font License, in public/fonts) ---------- */
let loading: Promise<unknown> | null = null;
export const useFonts = () => {
  const [handle] = React.useState(() => delayRender("fonts"));
  React.useEffect(() => {
    if (!loading) loading = Promise.all([
      new FontFace("KitDisplay", `url(${staticFile("fonts/ArchivoItalic.ttf")})`, {style: "italic", weight: "100 900", stretch: "62% 125%"}).load(),
      new FontFace("KitUI", `url(${staticFile("fonts/Archivo.ttf")})`, {weight: "100 900", stretch: "62% 125%"}).load(),
    ]).then((fs) => fs.forEach((f) => (document as any).fonts.add(f)));
    const done = () => continueRender(handle);
    loading.then(done, done);
  }, [handle]);
};
export const display: React.CSSProperties = {fontFamily: "KitDisplay", fontStyle: "italic", fontWeight: 900, fontStretch: "125%", textTransform: "uppercase"};
export const ui: React.CSSProperties = {fontFamily: "KitUI", fontWeight: 600};
