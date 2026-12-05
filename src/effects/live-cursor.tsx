/* LIVE CURSOR: a mouse pointer glides in and drags a selection box around the person's head, with a size readout and a name tag.
   Use it for: pointing things out. */
import React from "react";
import {AbsoluteFill} from "remotion";
import {env, io, lerp, r01, ui, useFx} from "../kit";

export const meta = {id: "live-cursor", name: "Live cursor", duration: 2.0, cutout: false, use: "pointing things out",
  params: {label: "the name tag next to the pointer (default Claude)", color: "selection color (default #4C8DFF)"}};

export default function LiveCursor() {
  const {t, d, p, head, accent} = useFx();
  const k = env(t, d), blue = p.color ?? "#4C8DFF";
  const m = r01(t, 0, 0.3, io), dr = r01(t, 0.25, d - 0.35, io);
  const bx0 = head.x - head.w / 2 - 30, by0 = head.top - 40;
  const bx1 = lerp(bx0, head.x + head.w / 2 + 30, dr), by1 = lerp(by0, head.y + 380, dr);
  const cx = dr > 0 ? bx1 : lerp(960, bx0, m), cy = dr > 0 ? by1 : lerp(1500, by0, m);
  return (
    <AbsoluteFill style={{opacity: k}}>
      {dr > 0 && <div style={{position: "absolute", left: bx0, top: by0, width: bx1 - bx0, height: by1 - by0, border: `3px solid ${blue}`, background: "rgba(76,141,255,.08)"}}>
        {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b], i) => <div key={i} style={{position: "absolute", left: `calc(${a * 100}% - 9px)`, top: `calc(${b * 100}% - 9px)`, width: 18, height: 18, background: "#fff", border: `3px solid ${blue}`}} />)}
        <div style={{position: "absolute", left: 0, top: -54, ...ui, fontWeight: 700, fontSize: 26, color: "#fff", background: blue, padding: "4px 12px", borderRadius: 8, whiteSpace: "nowrap"}}>{Math.round(bx1 - bx0)} × {Math.round(by1 - by0)}</div>
      </div>}
      <svg width="70" height="70" viewBox="0 0 24 24" style={{position: "absolute", left: cx - 8, top: cy - 6, filter: "drop-shadow(0 4px 8px rgba(0,0,0,.6))"}}><path d="M3 2 L3 19 L8 14.5 L11.5 22 L14.5 20.6 L11 13.4 L18 13.4 Z" fill="#fff" stroke="#111" strokeWidth="1.4" strokeLinejoin="round" /></svg>
      {dr > 0.3 && <div style={{position: "absolute", left: cx + 34, top: cy + 30, ...ui, fontWeight: 700, fontSize: 26, color: "#111", background: accent, padding: "3px 12px", borderRadius: 6}}>{p.label ?? "Claude"}</div>}
    </AbsoluteFill>
  );
}
