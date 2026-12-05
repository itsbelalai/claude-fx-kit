/* STICKER CUTOUT: the person freezes as a white-outlined sticker and slaps onto a halftone background.
   Use it for: the moment you introduce yourself. Needs the cutout. */
import React from "react";
import {AbsoluteFill} from "remotion";
import {Frozen, Person, ic, lerp, ob, r01, useFx} from "../kit";

export const meta = {id: "sticker-cutout", name: "Sticker cutout", duration: 1.8, cutout: true, use: "introducing yourself",
  params: {color: "the background color (default: the accent color)"}};

export default function StickerCutout() {
  const {t, d, p, head, accent, start} = useFx();
  const slap = r01(t, 0, 0.16, ob), out = r01(t, d - 0.1, d, ic);
  const id = `stk${start}`;
  return (
    <AbsoluteFill style={{opacity: 1 - out}}>
      <AbsoluteFill style={{background: p.color ?? accent}} />
      <AbsoluteFill style={{backgroundImage: "radial-gradient(rgba(0,0,0,.16) 32%, transparent 34%)", backgroundSize: "26px 26px", opacity: 0.9}} />
      <svg width="0" height="0" style={{position: "absolute"}}><filter id={id} x="-20%" y="-20%" width="140%" height="140%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="16" result="d" /><feFlood floodColor="#fff" /><feComposite in2="d" operator="in" result="w" />
        <feMerge><feMergeNode in="w" /><feMergeNode in="SourceGraphic" /></feMerge></filter></svg>
      <div style={{position: "absolute", inset: 0, transform: `translateY(${-30 * slap}px) rotate(${lerp(-12, -4, slap)}deg) scale(${lerp(1.45, 0.86, slap)})`, transformOrigin: `${head.x}px ${head.y + 300}px`,
        filter: "drop-shadow(14px 22px 0 rgba(0,0,0,.28))"}}>
        <div style={{position: "absolute", inset: 0, filter: `url(#${id})`}}><Frozen at={0.1}><Person /></Frozen></div>
      </div>
    </AbsoluteFill>
  );
}
