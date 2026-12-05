/* ORBIT RING: letters circle the person's head in 3D, passing behind the head and in front of it.
   Use it for: spinning the topic around your head before you get into it. Needs the cutout. */
import React from "react";
import {AbsoluteFill} from "remotion";
import {Person, display, ic, ob, r01, rgba, useFx} from "../kit";

export const meta = {id: "orbit-ring", name: "Orbit ring", duration: 2.6, cutout: true, use: "before you get into a topic",
  params: {text: "the words in the ring (default CLAUDE · EFFECTS ·)"}};

export default function OrbitRing() {
  const {t, d, p, head, accent} = useFx();
  const base = String(p.text ?? "CLAUDE · EFFECTS · ");
  const RING = (base.length < 30 ? base.repeat(Math.ceil(30 / base.length)) : base).split("");
  const k = r01(t, 0, 0.18, ob) * (1 - r01(t, d - 0.1, d, ic));
  const spin = t * 2.6;
  const chars = RING.map((ch, i) => { const th = spin - (i / RING.length) * Math.PI * 2;  // the front half reads left to right
    return {ch, x: head.x + Math.cos(th) * 400 * k, y: head.top + 70 + Math.sin(th) * 70 * k, front: Math.sin(th) > 0, s: 0.8 + 0.35 * (Math.sin(th) + 1) / 2, rot: Math.cos(th) * -60}; });
  const ring = (front: boolean) => chars.filter((x) => x.front === front).map((x, i) =>
    <div key={i} style={{position: "absolute", left: x.x, top: x.y, transform: `translate(-50%,-50%) rotateY(${x.rot}deg) scale(${x.s})`, opacity: k * (front ? 1 : 0.7), ...display, fontSize: 78, color: front ? accent : "#fff",
      textShadow: front ? `0 0 24px ${rgba(accent, 0.7)}, 0 4px 10px rgba(0,0,0,.6)` : "0 4px 10px rgba(0,0,0,.6)"}}>{x.ch}</div>);
  return (
    <AbsoluteFill>
      {ring(false)}
      <Person />
      {ring(true)}
    </AbsoluteFill>
  );
}
