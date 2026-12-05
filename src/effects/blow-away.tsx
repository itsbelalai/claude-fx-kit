/* BLOW AWAY: the person crumbles into dust that the wind carries off to the right, and the empty room is left.
   Use it for: leaving a scene (pairs well with PAPER TEAR right after it). Needs the cutout (person + empty room). */
import React from "react";
import {AbsoluteFill} from "remotion";
import {Frozen, Person, Plate, r01, rnd, useFx} from "../kit";

export const meta = {id: "blow-away", name: "Blow away", duration: 1.5, cutout: true, use: "leaving a scene",
  params: {}};

const CELL = 24;
export default function BlowAway() {
  const {t, d, head, start} = useFx();
  const [x0, y0, x1, y1] = head.box ?? [head.x - 450, head.top - 40, head.x + 450, 1920];
  const span = Math.max(1, x1 - x0), T = 0.8 * d;                  // everything has left by 80% of the effect
  const delayAt = (x: number, i: number) => (0.04 + 0.5 * (x - x0) / span + rnd(i) * 0.16) * T;   // the left edge goes first
  // the person stays only where the dust hasn't left yet: one clip path made of small cells
  const cells: React.ReactNode[] = [];
  let i = 0;
  for (let y = y0; y < y1; y += CELL) for (let x = x0; x < x1; x += CELL, i++) if (t < delayAt(x, i)) cells.push(<rect key={i} x={x} y={y} width={CELL + 0.5} height={CELL + 0.5} />);
  // the dust: grains that start inside the body outline and blow right and up
  const grains: React.ReactNode[] = [];
  for (let g = 0; g < 700; g++) {
    const gx = x0 + rnd(g * 3 + 1) * span, gy = y0 + Math.pow(rnd(g * 3 + 2), 0.8) * (y1 - y0);
    const nx = (gx - head.x) / (head.w * (gy < head.y + 260 ? 0.55 : 1.15));   // roughly inside the head, then the shoulders and body
    if (Math.abs(nx) > 1) continue;
    const q = Math.max(0, t - delayAt(gx, Math.floor((gy - y0) / CELL) * 1000 + g)) / T;
    if (q <= 0) continue;
    const a = Math.max(0, 1 - q * 2.2); if (a <= 0) continue;
    const vx = 900 + rnd(g + 7) * 1300, vy = -(250 + rnd(g + 11) * 700), wob = rnd(g + 13) * 6.28;
    const s = 3 + rnd(g + 17) * 5, col = ["#2b2b2b", "#5a5654", "#8c8681", "#c9c2bb", "#3d3a38"][g % 5];
    grains.push(<div key={g} style={{position: "absolute", left: gx + vx * q ** 1.6 + 40 * Math.sin(wob + q * 9), top: gy + vy * q ** 1.6, width: s, height: s, borderRadius: s / 2, background: col, opacity: a}} />);
  }
  const id = `ba${start}`;
  return (
    <AbsoluteFill>
      <Plate />
      <svg width="0" height="0" style={{position: "absolute"}}><clipPath id={id} clipPathUnits="userSpaceOnUse">{cells}</clipPath></svg>
      <div style={{position: "absolute", inset: 0, clipPath: `url(#${id})`, filter: `blur(${r01(t, 0, T, (x) => x) * 1.5}px)`}}><Frozen at={0.02}><Person /></Frozen></div>
      {grains}
    </AbsoluteFill>
  );
}
