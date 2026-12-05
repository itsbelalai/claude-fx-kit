/* CODE BODY: the person turns into a silhouette made of scrolling code, glowing in the dark room, then turns back.
   Use it for: tech topics. Needs the cutout. */
import React from "react";
import {AbsoluteFill} from "remotion";
import {Person, Video, r01, rgba, useFx} from "../kit";

export const meta = {id: "code-body", name: "Code body", duration: 2.4, cutout: true, use: "tech topics",
  params: {code: "the text that scrolls inside the body (default: a few lines of Remotion code)"}};

const SAMPLE = `const fx = useFx(); // claude code
export default function PopOut() {
  const k = r01(t, 0, 0.22, ob);
  return <Person style={{scale: 1 + k}} />;
}
render("MyEdit", {crf: 16, fps: 30});
for (const e of edit.effects) add(e);
if (head.top < 300) zoom(1.12);
`;
export default function CodeBody() {
  const {t, d, p, accent} = useFx();
  const k = r01(t, 0, 0.25, (x) => x) * (1 - r01(t, d - 0.25, d, (x) => x));
  const code = String(p.code ?? SAMPLE);
  const lines = Array.from({length: 70}, (_, i) => code.split("\n").filter(Boolean)[i % code.split("\n").filter(Boolean).length]);
  return (
    <AbsoluteFill>
      <Video style={{filter: `brightness(${1 - 0.75 * k}) saturate(${1 - 0.6 * k})`}} />
      {/* a dark silhouette with an accent glow around the outline */}
      <div style={{position: "absolute", inset: 0, opacity: k}}><Person style={{filter: `brightness(0) drop-shadow(0 0 14px ${rgba(accent, 0.9)}) drop-shadow(0 0 34px ${rgba(accent, 0.6)})`}} /></div>
      {/* the code, visible only inside the person's shape (white silhouette × code, multiplied), added on top with "screen" */}
      <div style={{position: "absolute", inset: 0, mixBlendMode: "screen", opacity: k}}>
        <div style={{position: "absolute", inset: 0, isolation: "isolate", background: "#000"}}>
          <Person style={{filter: "brightness(0) invert(1)"}} />
          <div style={{position: "absolute", inset: 0, mixBlendMode: "multiply", background: "#000", overflow: "hidden"}}>
            <div style={{position: "absolute", left: 0, right: 0, top: -((t * 260) % 600), fontFamily: "Menlo, 'Courier New', monospace", fontSize: 30, lineHeight: "38px", whiteSpace: "pre", padding: "0 20px"}}>
              {lines.map((l, i) => <div key={i} style={{color: i % 4 === 0 ? accent : i % 3 === 0 ? "#9BE7FF" : "#E8E8E8"}}>{l}{"   "}{l}</div>)}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
