/* CHARACTER INTRO: freeze frame, the world goes grey, an accent slash behind the person and a game-style name card.
   Use it for: when a guest walks in. Needs the cutout. */
import React from "react";
import {AbsoluteFill} from "remotion";
import {Frozen, Person, Video, display, ic, ob, oc, r01, ui, useFx} from "../kit";

export const meta = {id: "character-intro", name: "Character intro", duration: 1.9, cutout: true, use: "when a guest walks in",
  params: {tag: "small line above the name (default PLAYER 1)", name: "the big name (default YOUR NAME)", role: "line under the name (default CREATOR)",
    stats: "[[label, 0..1], …] bars (default POWER / SPEED / EDITING HOURS)"}};

export default function CharacterIntro() {
  const {t, d, p, accent} = useFx();
  const k = r01(t, 0, 0.08, (x) => x), slash = r01(t, 0.02, 0.2, oc), card = r01(t, 0.06, 0.3, ob), out = r01(t, d - 0.1, d, ic);
  const bars: [string, number][] = p.stats ?? [["POWER", 0.95], ["SPEED", 0.8], ["EDITING HOURS", 0.08]];
  return (
    <AbsoluteFill style={{opacity: 1 - out}}>
      <Frozen at={0.05}><Video style={{filter: `grayscale(${k}) brightness(${1 - 0.45 * k})`}} /></Frozen>
      <div style={{position: "absolute", left: -200, top: 200, width: 1500, height: 520, background: accent, transform: `rotate(-14deg) scaleX(${slash})`, transformOrigin: "0 50%", boxShadow: "0 30px 60px rgba(0,0,0,.4)"}} />
      <div style={{position: "absolute", inset: 0, filter: "drop-shadow(0 20px 30px rgba(0,0,0,.6))"}}><Frozen at={0.05}><Person /></Frozen></div>
      <div style={{position: "absolute", left: 56, top: 860, transform: `translateX(${(1 - card) * -700}px)`, width: 600, background: "rgba(10,10,13,.72)", borderLeft: `8px solid ${accent}`, borderRadius: 18, padding: "18px 24px"}}>
        <div style={{...ui, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: accent}}>{p.tag ?? "PLAYER 1"}</div>
        <div style={{...display, fontSize: 112, lineHeight: 0.9, color: "#fff", whiteSpace: "nowrap"}}>{p.name ?? "YOUR NAME"}</div>
        <div style={{...ui, fontWeight: 700, fontSize: 34, color: "#fff", margin: "6px 0 18px"}}>{p.role ?? "CREATOR"}</div>
        {bars.map(([n, v], i) => { const g = r01(t, 0.2 + i * 0.06, 0.45 + i * 0.06, oc);
          return <div key={n} style={{display: "flex", alignItems: "center", gap: 14, margin: "8px 0"}}>
            <span style={{...ui, fontWeight: 800, fontSize: 26, color: "#fff", width: 250}}>{n}</span>
            <div style={{width: 300, height: 22, background: "rgba(255,255,255,.18)", borderRadius: 4}}><div style={{width: `${v * g * 100}%`, height: "100%", background: v < 0.2 ? "#ff3b3b" : accent, borderRadius: 4}} /></div>
          </div>; })}
      </div>
    </AbsoluteFill>
  );
}
