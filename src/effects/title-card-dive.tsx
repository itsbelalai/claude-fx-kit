/* TITLE CARD DIVE: a chapter card with a window in it; the camera dives through the window onto the person.
   Use it for: between chapters, so nobody gets lost. */
import React from "react";
import {AbsoluteFill, Easing} from "remotion";
import {lerp, r01, ui, useFx} from "../kit";

export const meta = {id: "title-card-dive", name: "Title card dive", duration: 2.0, cutout: false, use: "between chapters, so nobody gets lost",
  params: {label: "the chapter title (default CHAPTER 01)"}};

export default function TitleCardDive() {
  const {t, d, p, head, accent} = useFx();
  const dive = r01(t, 0.38 * d, 0.85 * d, Easing.in(Easing.quad));
  if (dive >= 1) return null;                                     // after the dive the normal video shows
  const s = lerp(1, 9, dive), wx = head.x, wy = head.y + 40, Wd = 420, Hh = 520;
  const ff = String(Math.floor(t * 25) % 25).padStart(2, "0");
  const fade = 1 - r01(dive, 0, 0.08, (x) => x);
  return (
    <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: `${wx}px ${wy}px`}}>
      <div style={{position: "absolute", left: wx - Wd / 2, top: wy - Hh / 2, width: Wd, height: Hh, borderRadius: 26, boxShadow: "0 0 0 3000px #0E0E10", outline: `6px solid ${accent}`}} />
      <div style={{position: "absolute", left: 0, right: 0, top: wy + Hh / 2 + 40, opacity: fade, textAlign: "center", ...ui, fontWeight: 800, fontSize: 34, letterSpacing: 12, color: "rgba(255,255,255,.7)"}}>{p.label ?? "CHAPTER 01"}</div>
      <div style={{position: "absolute", left: 0, right: 0, top: wy + Hh / 2 + 95, opacity: fade, textAlign: "center", fontFamily: "monospace", fontSize: 34, color: "rgba(255,255,255,.55)"}}>● REC 00:00:04:{ff}</div>
      <AbsoluteFill style={{background: "repeating-linear-gradient(0deg, rgba(255,255,255,.025) 0 2px, transparent 2px 4px)"}} />
    </AbsoluteFill>
  );
}
