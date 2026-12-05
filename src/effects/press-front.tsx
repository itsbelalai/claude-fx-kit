/* PRESS FRONT: the person lands on the front page of a newspaper that spins in.
   Use it for: big news. */
import React from "react";
import {AbsoluteFill} from "remotion";
import {ic, lerp, oc, r01, useFx} from "../kit";
import {Page} from "./_page";

export const meta = {id: "press-front", name: "Press front", duration: 1.8, cutout: false, use: "big news",
  params: {paper: "newspaper name (default The Daily Reel)", headline: "the headline", subhead: "the line under it"}};

export default function PressFront() {
  const {t, d} = useFx();
  const k = r01(t, 0, 0.3, oc), out = r01(t, d - 0.1, d, ic);
  return <AbsoluteFill style={{background: "#111", opacity: 1 - out}}><div style={{position: "absolute", inset: 0, transform: `rotate(${(1 - k) * 360}deg) scale(${lerp(0.15, 1, k)})`}}><Page /></div></AbsoluteFill>;
}
