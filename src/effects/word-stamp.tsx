/* WORD STAMP: one big word slams onto the wall behind the person like an ink stamp, with a small camera punch.
   Use it for: the one word that matters. Behind the person when the cutout exists, in front otherwise. */
import React from "react";
import {AbsoluteFill} from "remotion";
import {Person, Video, display, ic, interpolateKick, lerp, r01, useFx} from "../kit";

export const meta = {id: "word-stamp", name: "Word stamp", duration: 1.6, cutout: false, use: "the one word that matters",
  params: {text: "the word (default FREE)", color: "stamp color (default: the accent color)", front: "true = always in front of the person"}};

export default function WordStamp() {
  const {t, d, p, head, accent, hasCutout, start} = useFx();
  const word = String(p.text ?? "FREE").toUpperCase(), col = p.color ?? accent;
  const hit = r01(t, 0, 0.1, (x) => x), out = r01(t, d - 0.15, d, ic), punch = interpolateKick(t, 0.1, 0.35);
  const size = Math.min(270, 1400 / Math.max(3, word.length));
  const y = Math.max(250, head.top - 10);                         // high on the wall: the head only covers the bottom of the word
  const id = `ws${start}`;
  const stamp = (
    <div style={{position: "absolute", left: 540, top: y, transform: `translate(-50%,-50%) rotate(-7deg) scale(${lerp(2.4, 1, hit)})`, opacity: hit * (1 - out), whiteSpace: "nowrap", filter: `url(#${id})`}}>
      <div style={{...display, fontSize: size, lineHeight: 1, color: col, border: `14px solid ${col}`, borderRadius: 28, padding: "6px 36px 14px"}}>{word}</div>
    </div>
  );
  const behind = hasCutout && !p.front;
  return (
    <AbsoluteFill style={{transform: `scale(${1 + 0.04 * punch})`}}>
      <svg width="0" height="0" style={{position: "absolute"}}><filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" result="n" />
        <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -4 0 0 0 3.1" result="holes" />
        <feComposite in="SourceGraphic" in2="holes" operator="in" />
      </filter></svg>
      {behind ? <><Video />{stamp}<Person /></> : <><Video />{stamp}</>}
    </AbsoluteFill>
  );
}
