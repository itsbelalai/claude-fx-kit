/* All 20 effects back to back on your video, each with its name and what it's for. Good for a quick look at the whole kit.
   Render only some: npx remotion render src/index.ts Gallery out/gallery.mp4 --props='{"only": ["pop-out", "orbit-ring"]}' */
import React from "react";
import {AbsoluteFill, Loop, OffthreadVideo, Sequence, getInputProps, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {FxProvider, KitProps, KitProvider, display, ui, useFonts} from "./kit";
import {EFFECTS} from "./effects";

const GAP = 0.6;                                                  // seconds of plain video between two effects
const list = () => { const only = (getInputProps() as any).only as string[] | undefined; return only?.length ? EFFECTS.filter((e) => only.includes(e.meta.id)) : EFFECTS; };
const layout = (fps: number) => { let t = GAP; return list().map((e) => { const at = t; t += e.meta.duration + GAP; return {e, at, from: Math.round(at * fps)}; }); };
export const galleryFrames = (fps: number) => { const L = layout(fps); const last = L[L.length - 1]; return Math.round((last.at + last.e.meta.duration + GAP) * fps); };

const Label: React.FC<{n: number; name: string; use: string; accent: string}> = ({n, name, use, accent}) => {
  const f = useCurrentFrame();
  const k = Math.min(1, f / 6);
  return (
    <div style={{position: "absolute", left: 0, right: 0, bottom: 120, textAlign: "center", opacity: k, zIndex: 100}}>
      <div style={{...display, fontSize: 84, color: "#fff", textShadow: "0 6px 24px rgba(0,0,0,.8)"}}><span style={{color: accent}}>{String(n).padStart(2, "0")}</span> {name}</div>
      <div style={{display: "inline-block", marginTop: 10, ...ui, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "#fff", background: "rgba(10,10,13,.75)", borderRadius: 24, padding: "8px 22px"}}>USE IT FOR · {use.toUpperCase()}</div>
    </div>
  );
};

export const Gallery: React.FC<KitProps> = ({edit, cutout, videoFrames}) => {
  useFonts();
  const {fps} = useVideoConfig();
  const accent = edit.accent ?? "#FF6A00";
  return (
    <KitProvider value={{video: edit.video, cutout, accent, videoFrames}}>
      <AbsoluteFill style={{background: "#000"}}>
        <Loop durationInFrames={Math.max(1, videoFrames)}>
          <OffthreadVideo src={staticFile(edit.video)} muted style={{position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover"}} />
        </Loop>
        {layout(fps).map(({e, at, from}) => (
          <Sequence key={e.meta.id} from={from} durationInFrames={Math.round(e.meta.duration * fps)} name={e.meta.name}>
            <FxProvider value={{start: from, at, d: e.meta.duration, params: {effect: e.meta.id, at}}}><e.Component /></FxProvider>
            <Label n={EFFECTS.indexOf(e) + 1} name={e.meta.name} use={e.meta.use} accent={accent} />
          </Sequence>
        ))}
      </AbsoluteFill>
    </KitProvider>
  );
};
