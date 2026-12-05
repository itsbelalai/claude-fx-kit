/* The newspaper front page shared by PRESS FRONT and PAPER TEAR. */
import React from "react";
import {Video, display, useFx} from "../kit";

const INK = "#1B1712";
export const Page: React.FC = () => {
  const {p, head} = useFx();
  return (
    <div style={{position: "absolute", left: 50, top: 250, width: 980, height: 1420, background: "#EFE8DA", boxShadow: "0 40px 90px rgba(0,0,0,.6)", padding: "36px 46px", color: INK}}>
      <div style={{fontFamily: "Georgia, serif", fontWeight: 900, fontSize: 96, textAlign: "center", borderBottom: `4px double ${INK}`, paddingBottom: 8}}>{p.paper ?? "The Daily Reel"}</div>
      <div style={{display: "flex", justifyContent: "space-between", fontFamily: "Georgia, serif", fontSize: 24, padding: "8px 0", borderBottom: `2px solid ${INK}`}}><span>VOL. 1</span><span>EXTRA EDITION</span><span>FREE</span></div>
      <div style={{...display, fontStyle: "normal", fontStretch: "100%", fontSize: 92, lineHeight: 0.95, textAlign: "center", margin: "24px 0 8px"}}>{p.headline ?? "BIG NEWS, JUST DROPPED"}</div>
      <div style={{fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: 34, textAlign: "center", marginBottom: 20}}>{p.subhead ?? "Sources confirm. Details inside."}</div>
      <div style={{display: "flex", gap: 26}}>
        <div style={{width: 540, height: 700, overflow: "hidden", position: "relative", flex: "none", border: `2px solid ${INK}`}}>
          <div style={{position: "absolute", left: 270 - head.x * 0.8, top: 330 - head.y * 0.8, width: 1080, height: 1920, transform: "scale(.8)", transformOrigin: "0 0", filter: "grayscale(1) contrast(1.5)"}}><Video /></div>
          <div style={{position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(0,0,0,.35) 30%, transparent 32%)", backgroundSize: "7px 7px", mixBlendMode: "multiply"}} />
        </div>
        <div style={{flex: 1}}>{Array.from({length: 26}, (_, i) => <div key={i} style={{height: 12, margin: "0 0 14px", background: "rgba(27,23,18,.55)", width: `${70 + ((i * 37) % 30)}%`}} />)}</div>
      </div>
    </div>
  );
};
