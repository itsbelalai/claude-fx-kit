/* STORYBOARD DECK: the shot shrinks into a card and a deck of numbered frames fans out, each a different moment of the video.
   Use it for: steps and plans. */
import React from "react";
import {AbsoluteFill} from "remotion";
import {Frozen, NIGHT, Video, display, ic, io, lerp, ob, r01, ui, useFx} from "../kit";

export const meta = {id: "storyboard-deck", name: "Storyboard deck", duration: 2.8, cutout: false, use: "steps and plans",
  params: {steps: "the card labels (default [\"HOOK\", \"POINT\", \"PROOF\", \"CTA\"])", gap: "seconds between the frames on the cards (default 1.5)"}};

export default function StoryboardDeck() {
  const {t, d, p, accent} = useFx();
  const steps: string[] = p.steps ?? ["HOOK", "POINT", "PROOF", "CTA"];
  const gap = Number(p.gap ?? 1.5), n = steps.length;
  const shrink = r01(t, 0, 0.3, io), out = r01(t, d - 0.25, d, ic);
  const CW = 470, CH = 836;                                       // one card (9:16)
  return (
    <AbsoluteFill style={{background: NIGHT}}>
      <AbsoluteFill style={{backgroundImage: "radial-gradient(rgba(255,255,255,.08) 2px, transparent 2px)", backgroundSize: "40px 40px"}} />
      <div style={{position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", ...display, fontSize: 70, color: "#fff", opacity: r01(t, 0.3, 0.5) * (1 - out)}}>THE PLAN</div>
      {steps.map((s, i) => {
        const fan = r01(t, 0.3 + i * 0.12, 0.65 + i * 0.12, ob) * (1 - out);
        const mid = (n - 1) / 2, a = (i - mid) * 9 * fan, x = 540 + (i - mid) * 190 * fan, y = 900 + Math.abs(i - mid) * 40 * fan;
        const sc = i === 0 ? lerp(1920 / CH, 1, shrink) : 1;          // card 1 starts as the full shot
        const first = i === 0;
        if (!first && fan <= 0) return null;
        return (
          <div key={i} style={{position: "absolute", left: (first ? lerp(540, x, fan) : x) - CW / 2, top: (first ? lerp(960, y, fan) : y) - CH / 2, width: CW, height: CH,
            transform: `rotate(${a}deg) scale(${sc})`, borderRadius: lerp(0, 26, shrink), overflow: "hidden", border: `${6 * shrink}px solid #fff`, boxShadow: "0 30px 70px rgba(0,0,0,.6)", zIndex: first && fan < 0.5 ? 10 : i}}>
            <div style={{position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${CW / 1080})`, transformOrigin: "0 0"}}>
              {first ? <Video /> : <Frozen at={0}><Video offset={Math.round(i * gap * 30)} /></Frozen>}
            </div>
            <div style={{position: "absolute", left: 18, top: 18, ...display, fontSize: 54, color: accent, textShadow: "0 3px 12px rgba(0,0,0,.7)", opacity: shrink}}>{String(i + 1).padStart(2, "0")}</div>
            <div style={{position: "absolute", left: 0, right: 0, bottom: 0, padding: "14px 18px", background: "rgba(10,10,13,.82)", ...ui, fontWeight: 800, fontSize: 34, letterSpacing: 3, color: "#fff", opacity: shrink}}>{s}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}
