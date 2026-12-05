/* INCOMING CALL: a phone call banner drops in from the top, the red button gets pressed, "Call declined".
   Use it for: when the video starts to drag (a pattern interrupt). */
import React from "react";
import {NIGHT, display, ic, ob, r01, ui, useFx} from "../kit";

export const meta = {id: "incoming-call", name: "Incoming call", duration: 2.2, cutout: false, use: "when the video starts to drag",
  params: {caller: "who's calling (default Claude)", status: "first line under the name (default Incoming call…)", declined: "line after the press (default Call declined)"}};

export default function IncomingCall() {
  const {t, d, p, accent} = useFx();
  const caller = String(p.caller ?? "Claude");
  const drop = r01(t, 0, 0.16, ob), press = t >= 0.55 * d && t < 0.62 * d, declined = t >= 0.62 * d, up = r01(t, d - 0.14, d, ic);
  return (
    <div style={{position: "absolute", left: 30, width: 1020, top: 120, height: 170, transform: `translateY(${(1 - drop) * -300 - up * 340}px)`, borderRadius: 50,
      background: "rgba(30,30,34,.95)", boxShadow: "0 24px 60px rgba(0,0,0,.55)", display: "flex", alignItems: "center", padding: "0 32px", gap: 26}}>
      <div style={{width: 104, height: 104, borderRadius: 52, background: accent, display: "grid", placeItems: "center", ...display, fontSize: 50, color: NIGHT, flex: "none"}}>{caller.slice(0, 1)}</div>
      <div style={{flex: 1}}>
        <div style={{...ui, fontWeight: 700, fontSize: 44, color: "#fff"}}>{caller}</div>
        <div style={{...ui, fontSize: 32, color: declined ? "#ff453a" : "rgba(255,255,255,.6)"}}>{declined ? (p.declined ?? "Call declined") : (p.status ?? "Incoming call…")}</div>
      </div>
      {!declined && <>
        <div style={{width: 96, height: 96, borderRadius: 48, background: "#ff3b30", display: "grid", placeItems: "center", transform: `scale(${press ? 0.85 : 1})`}}><svg width="50" height="50" viewBox="0 0 24 24"><path d="M3 15c5-4 13-4 18 0l-2 3-4-1v-3c-2-.6-4-.6-6 0v3l-4 1z" fill="#fff" /></svg></div>
        <div style={{width: 96, height: 96, borderRadius: 48, background: "#34c759", display: "grid", placeItems: "center"}}><svg width="50" height="50" viewBox="0 0 24 24"><path d="M6 3l3 4-2 2c1 3 4 6 7 7l2-2 4 3-2 3C10 20 4 14 3 5z" fill="#fff" /></svg></div>
      </>}
    </div>
  );
}
