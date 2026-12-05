/* VHS REWIND: the video plays backwards like an old tape: REWIND on screen, scan lines, color bleed and a tracking band.
   Use it for: "wait, go back". */
import React from "react";
import {AbsoluteFill} from "remotion";
import {Frozen, Video, r01, useFx} from "../kit";

export const meta = {id: "vhs-rewind", name: "VHS rewind", duration: 1.6, cutout: false, use: "\"wait, go back\"",
  params: {speed: "how fast it rewinds (default 3 = three times normal speed)"}};

export default function VhsRewind() {
  const {t, d, f, p, start} = useFx();
  const speed = Number(p.speed ?? 3), back = Math.round(f * speed);       // frozen on frame 0, so the tape position is start − speed × f
  const k = r01(t, 0, 0.08, (x) => x) * (1 - r01(t, d - 0.1, d, (x) => x));
  const band = ((t * 900) % 2300) - 200;
  const id = `vhs${start}`;
  return (
    <AbsoluteFill style={{background: "#000"}}>
      <svg width="0" height="0" style={{position: "absolute"}}><filter id={id}>
        <feColorMatrix in="SourceGraphic" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" /><feOffset in="r" dx={10 * k} result="ro" />
        <feColorMatrix in="SourceGraphic" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="gb" /><feOffset in="gb" dx={-6 * k} result="gbo" />
        <feBlend in="ro" in2="gbo" mode="screen" />
      </filter></svg>
      <div style={{position: "absolute", inset: 0, filter: `url(#${id}) saturate(${1 - 0.35 * k}) contrast(${1 + 0.15 * k})`}}>
        <Frozen at={0}><Video offset={-back} /></Frozen>
      </div>
      <AbsoluteFill style={{background: "repeating-linear-gradient(0deg, rgba(0,0,0,.28) 0 3px, transparent 3px 6px)", opacity: k}} />
      <div style={{position: "absolute", left: 0, right: 0, top: band, height: 90, background: "linear-gradient(180deg, transparent, rgba(255,255,255,.22) 40%, rgba(255,255,255,.08) 60%, transparent)", filter: "blur(2px)", opacity: k}} />
      <div style={{position: "absolute", left: 70, top: 150, fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: 76, color: "#fff", textShadow: "4px 4px 0 rgba(0,0,0,.6)", opacity: k * (Math.floor(t * 4) % 2 ? 1 : 0.85)}}>◀◀ REWIND</div>
      <div style={{position: "absolute", right: 70, bottom: 170, fontFamily: "'Courier New', monospace", fontWeight: 700, fontSize: 52, color: "#fff", textShadow: "3px 3px 0 rgba(0,0,0,.6)", opacity: k}}>
        SP 0:{String(Math.max(0, Math.floor((start - back) / 30))).padStart(2, "0")}
      </div>
    </AbsoluteFill>
  );
}
