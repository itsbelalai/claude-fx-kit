/* SHOCKWAVE: rings blast out from the person's head with a flash and a camera punch; an optional word slams in.
   Use it for: big statements. */
import React from "react";
import {AbsoluteFill} from "remotion";
import {Video, display, interpolateKick, lerp, ob, r01, rgba, useFx} from "../kit";

export const meta = {id: "shockwave", name: "Shockwave", duration: 1.4, cutout: false, use: "big statements",
  params: {text: "a word that slams in with the blast (optional)"}};

export default function Shockwave() {
  const {t, d, p, head, accent} = useFx();
  const punch = interpolateKick(t, 0, 0.3), flash = 1 - r01(t, 0, 0.18, (x) => x);
  const cx = head.x, cy = head.y;
  const rings = [0, 0.09, 0.2].map((delay, i) => { const q = r01(t, delay, delay + 0.75, (x) => 1 - Math.pow(1 - x, 2.2)); return {r: lerp(60, 1500, q), w: lerp(46, 2, q), a: (1 - q) * (q > 0 ? 1 : 0), col: i === 1 ? accent : "#fff"}; });
  const txt = p.text ? String(p.text).toUpperCase() : null, tk = r01(t, 0.04, 0.2, ob), tout = r01(t, d - 0.2, d, (x) => x);
  return (
    <AbsoluteFill>
      <div style={{position: "absolute", inset: 0, transform: `scale(${1 + 0.07 * punch})`, transformOrigin: `${cx}px ${cy}px`, filter: `saturate(${1 + 0.4 * punch})`}}><Video /></div>
      <svg width="1080" height="1920" style={{position: "absolute", left: 0, top: 0}}>
        {rings.map((g, i) => <circle key={i} cx={cx} cy={cy} r={g.r} fill="none" stroke={g.col} strokeWidth={g.w} opacity={g.a} />)}
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(circle at ${cx}px ${cy}px, rgba(255,255,255,.85), ${rgba(accent, 0.25)} 30%, transparent 60%)`, opacity: flash * 0.8}} />
      {txt && <div style={{position: "absolute", left: 540, top: 1500, transform: `translate(-50%,-50%) rotate(-4deg) scale(${lerp(2.2, 1, tk)})`, opacity: tk * (1 - tout), ...display, fontSize: Math.min(200, 1500 / Math.max(3, txt.length)), color: "#fff",
        textShadow: `0 0 40px ${rgba(accent, 0.8)}, 0 10px 0 rgba(0,0,0,.4)`, whiteSpace: "nowrap"}}>{txt}</div>}
    </AbsoluteFill>
  );
}
