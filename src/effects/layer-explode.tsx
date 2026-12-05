/* LAYER EXPLODE: the shot turns in 3D and splits into its layers (background, graphics, person), then snaps back.
   Use it for: showing how something's made. Needs the cutout. */
import React from "react";
import {AbsoluteFill} from "remotion";
import {NIGHT, Person, Video, display, io, r01, rgba, ui, useFx} from "../kit";

export const meta = {id: "layer-explode", name: "Layer explode", duration: 2.8, cutout: true, use: "showing how something's made",
  params: {middle: "the big word on the middle layer (default LAYERS)", labels: "[background, graphics, person] tags (default BACKGROUND, GRAPHICS, YOU)"}};

export default function LayerExplode() {
  const {t, d, p, head, accent} = useFx();
  const L = r01(t, 0.02, 0.42 * d, io) * (1 - r01(t, d - 0.32 * d, d - 0.02, io));
  const [lb, lg, ly] = p.labels ?? ["BACKGROUND", "GRAPHICS", "YOU"];
  const lay = (z: number): React.CSSProperties => ({position: "absolute", inset: 0, transform: `translateZ(${z * L}px)`, transformStyle: "preserve-3d"});
  const tag = (txt: string, x: number, y: number, col = accent) => <div style={{position: "absolute", left: x, top: y, ...ui, fontWeight: 800, fontSize: 34, letterSpacing: 2, color: col, opacity: r01(L, 0.4, 0.9), whiteSpace: "nowrap", textShadow: "0 2px 10px rgba(0,0,0,.8)"}}>{txt}</div>;
  return (
    <AbsoluteFill style={{background: NIGHT, perspective: 2000, perspectiveOrigin: "50% 42%"}}>
      <div style={{position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateY(${-34 * L}deg) rotateX(${7 * L}deg) scale(${1 - 0.36 * L})`}}>
        <div style={{...lay(-460), outline: `5px solid ${rgba("#FFFFFF", 0.65 * L)}`}}>
          <Video style={{filter: `blur(${8 * L}px) brightness(${1 - 0.35 * L})`}} />{tag(lb, 40, 1780, "#fff")}
        </div>
        <div style={{...lay(-150), outline: `4px dashed ${rgba(accent, 0.8 * L)}`}}>
          <div style={{position: "absolute", left: 540, top: 330, transform: "translate(-50%,-50%)", ...display, fontSize: 120, color: accent, opacity: L, textShadow: `0 0 50px ${rgba(accent, 0.6)}`}}>{p.middle ?? "LAYERS"}</div>
          {tag(lg, 40, 120)}
        </div>
        <div style={{...lay(170)}}><Person />{tag(ly, head.x + head.w / 2 + 30, head.y - 40)}</div>
      </div>
    </AbsoluteFill>
  );
}
