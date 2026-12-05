/* POP OUT: the shot shrinks into a framed photo and the person's head breaks out over the top edge.
   Use it for: the first second of a video, so people stop scrolling. Needs the cutout. */
import React from "react";
import {AbsoluteFill} from "remotion";
import {NIGHT, Person, Video, io, lerp, ob, r01, useFx} from "../kit";

export const meta = {id: "pop-out", name: "Pop out", duration: 2.5, cutout: true, use: "the first second, so people stop scrolling",
  params: {}};

export default function PopOut() {
  const {t, d, head} = useFx();
  const k = r01(t, 0, 0.22, ob) * (1 - r01(t, d - 0.12, d, io));
  const drift = t / d;                                            // a slow turn while it holds, so it never looks frozen
  const R = {l: lerp(0, 100, k), r: lerp(1080, 980, k), t: lerp(0, head.top + 170, k), b: lerp(1920, 1520, k)};
  const rot = (-2.5 + 2 * drift) * k, z = 1 + 0.04 * drift * k;
  // the head may cross the top edge of the photo: everything above R.t is allowed, inside the photo is allowed
  const clip = `polygon(0 0, 1080px 0, 1080px ${R.t}px, ${R.r}px ${R.t}px, ${R.r}px ${R.b}px, ${R.l}px ${R.b}px, ${R.l}px ${R.t}px, 0 ${R.t}px)`;
  return (
    <AbsoluteFill style={{background: NIGHT}}>
      {/* behind the photo: the same shot, blurred and dimmed, so the screen never looks empty */}
      <Video style={{filter: `blur(${30 * k}px) brightness(${1 - 0.5 * k})`, transform: `scale(${1 + 0.12 * k})`, transformOrigin: "540px 900px"}} />
      <div style={{position: "absolute", inset: 0, transform: `rotate(${rot}deg) scale(${z})`, transformOrigin: "540px 1000px"}}>
        <div style={{position: "absolute", left: R.l - 14 * k, top: R.t - 14 * k, width: R.r - R.l + 28 * k, height: R.b - R.t + 28 * k, background: "#fff", borderRadius: 30 * k, boxShadow: `0 40px 90px rgba(0,0,0,${0.6 * k})`}} />
        <div style={{position: "absolute", inset: 0, clipPath: `inset(${R.t}px ${1080 - R.r}px ${1920 - R.b}px ${R.l}px round ${22 * k}px)`}}><Video /></div>
        <div style={{position: "absolute", inset: 0, clipPath: clip, transform: `scale(${1 + 0.05 * k})`, transformOrigin: `${head.x}px ${R.b}px`, filter: `drop-shadow(0 18px 24px rgba(0,0,0,${0.55 * k}))`}}><Person /></div>
      </div>
    </AbsoluteFill>
  );
}
