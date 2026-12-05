/* PREDICT KEYS: a prompt box types a line, a grey suggestion appears, Tab accepts it and the send button lights up.
   Use it for: showing a prompt being typed. */
import React from "react";
import {AbsoluteFill} from "remotion";
import {NIGHT, env, ob, r01, ui, useFx} from "../kit";

export const meta = {id: "predict-keys", name: "Predict keys", duration: 2.6, cutout: false, use: "typing a prompt",
  params: {typed: "what gets typed (default \"make my intro\")", suggestion: "the grey suggestion that Tab accepts (default \" pop out in the first second\")"}};

export default function PredictKeys() {
  const {t, d, p, accent} = useFx();
  const typed = String(p.typed ?? "make my intro"), sug = String(p.suggestion ?? " pop out in the first second");
  const k = env(t, d), pop = r01(t, 0, 0.2, ob);
  const n = Math.floor(r01(t, 0.2, 0.2 + typed.length * 0.045, (x) => x) * typed.length);
  const showSug = t > 0.3 + typed.length * 0.045, tab = t > 0.62 * d, press = t > 0.58 * d && t < 0.66 * d, sent = t > 0.8 * d;
  return (
    <AbsoluteFill style={{opacity: k}}>
      <div style={{position: "absolute", left: 60, right: 60, top: 1300, transform: `translateY(${(1 - pop) * 120}px) scale(${0.9 + 0.1 * pop})`, background: "rgba(22,24,29,.96)", border: `2px solid ${tab ? accent : "rgba(255,255,255,.18)"}`,
        borderRadius: 34, padding: "30px 34px", boxShadow: "0 30px 70px rgba(0,0,0,.55)"}}>
        <div style={{...ui, fontSize: 24, fontWeight: 700, letterSpacing: 2, color: "rgba(255,255,255,.5)", marginBottom: 12}}>PROMPT</div>
        <div style={{...ui, fontSize: 46, lineHeight: 1.25, color: "#fff", minHeight: 116}}>
          {typed.slice(0, n)}
          {showSug && <span style={{color: tab ? "#fff" : "rgba(255,255,255,.35)"}}>{sug}</span>}
          {Math.floor(t * 3) % 2 === 0 && <span style={{display: "inline-block", width: 4, height: 50, background: accent, marginLeft: 4, verticalAlign: "middle"}} />}
        </div>
        <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 18}}>
          {showSug && !tab ? <div style={{...ui, fontSize: 26, color: "rgba(255,255,255,.6)", display: "flex", alignItems: "center", gap: 10}}>
            <span style={{border: "2px solid rgba(255,255,255,.5)", borderRadius: 10, padding: "4px 14px", transform: `scale(${press ? 0.9 : 1})`, display: "inline-block"}}>Tab</span> to accept</div> : <div />}
          <div style={{width: 78, height: 78, borderRadius: 39, background: sent || tab ? accent : "#3A3E4A", display: "grid", placeItems: "center"}}>
            <svg width="36" height="36" viewBox="0 0 40 40"><path d="M20 33 V9 M9 20 L20 9 L31 20" stroke={sent || tab ? NIGHT : "#888"} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
