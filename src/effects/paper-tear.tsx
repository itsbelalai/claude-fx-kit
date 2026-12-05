/* PAPER TEAR: a newspaper page slams over the screen, then tears in two and the halves fall away to show the video.
   Use it for: coming back in (pairs well right after BLOW AWAY). */
import React from "react";
import {AbsoluteFill, Easing} from "remotion";
import {lerp, ob, r01, useFx} from "../kit";
import {Page} from "./_page";

export const meta = {id: "paper-tear", name: "Paper tear", duration: 1.3, cutout: false, use: "coming back in",
  params: {paper: "newspaper name", headline: "the headline on the page", subhead: "the line under it"}};

const JAG = Array.from({length: 22}, (_, i) => [i / 21, ((i * 53) % 7) / 7 - 0.5] as [number, number]);
export default function PaperTear() {
  const {t, d} = useFx();
  const slam = r01(t, 0, 0.12, ob), k = r01(t, 0.42, 0.95 * d, Easing.in(Easing.quad));
  if (k >= 1) return null;
  const line = JAG.map(([y, j]) => `${540 + 120 * (0.5 - y) + j * 34}px ${y * 1920}px`);
  const left = `polygon(0 0, ${line.join(", ")}, 0 1920px)`, right = `polygon(1080px 0, ${line.join(", ")}, 1080px 1920px)`;
  const half = (clip: string, dir: number) => (
    <div style={{position: "absolute", inset: 0, clipPath: clip, transform: `translate(${dir * 700 * k}px, ${400 * k * k}px) rotate(${dir * 18 * k}deg)`, transformOrigin: `${540 + dir * 540}px 0`,
      filter: "drop-shadow(0 20px 30px rgba(0,0,0,.5))"}}><div style={{position: "absolute", inset: 0, background: "#111"}} /><Page /></div>
  );
  return <AbsoluteFill style={{transform: `scale(${lerp(1.12, 1, slam)})`, opacity: Math.min(1, slam * 3)}}>{half(left, -1)}{half(right, 1)}</AbsoluteFill>;
}
