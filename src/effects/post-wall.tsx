/* POST WALL: social posts and comments pop up on the wall behind the person, one after another.
   Use it for: social proof. Behind the person when the cutout exists, in front otherwise. */
import React from "react";
import {AbsoluteFill} from "remotion";
import {NIGHT, Person, Video, display, ic, ob, r01, rnd, ui, useFx} from "../kit";

export const meta = {id: "post-wall", name: "Post wall", duration: 2.8, cutout: false, use: "social proof",
  params: {posts: "[{\"user\": \"@name\", \"text\": \"…\", \"likes\": \"2.4K\"}, …] (default: 8 sample comments)", title: "counter line (optional, e.g. \"1,240 COMMENTS\")"}};

const SAMPLE = [
  {user: "@maya.edits", text: "how is this not After Effects 😳", likes: "2.4K"}, {user: "@dan_films", text: "the orbit ring is crazy", likes: "1.1K"},
  {user: "@studio.kai", text: "saving this for my next reel", likes: "980"}, {user: "@lena.creates", text: "EDIT 🙏", likes: "640"},
  {user: "@ok.josh", text: "Claude did all of that??", likes: "3.2K"}, {user: "@rina.motion", text: "the paper tear 🔥🔥", likes: "512"},
  {user: "@tomvisuals", text: "my editor is shaking", likes: "1.9K"}, {user: "@ayo.builds", text: "need the prompts asap", likes: "770"},
];
const SPOTS = [[60, 330], [600, 380], [40, 760], [640, 820], [70, 1180], [630, 1230], [120, 1560], [580, 1620]];

export default function PostWall() {
  const {t, d, p, accent, hasCutout} = useFx();
  const posts: {user: string; text: string; likes: string}[] = p.posts ?? SAMPLE;
  const out = r01(t, d - 0.2, d, ic);
  const card = (q: typeof posts[0], i: number) => {
    const k = r01(t, 0.08 + i * 0.12, 0.3 + i * 0.12, ob) * (1 - out);
    if (k <= 0) return null;
    const [x, y] = SPOTS[i % SPOTS.length];
    return (
      <div key={i} style={{position: "absolute", left: x, top: y, width: 400, transform: `scale(${k}) rotate(${(rnd(i) - 0.5) * 8}deg)`, transformOrigin: "50% 50%", background: "#fff", borderRadius: 26, padding: "18px 20px",
        boxShadow: "0 18px 40px rgba(0,0,0,.45)", display: "flex", gap: 14}}>
        <div style={{width: 58, height: 58, borderRadius: 29, flex: "none", background: [accent, "#4C8DFF", "#34C759", "#AF52DE", "#FF2D55"][i % 5], display: "grid", placeItems: "center", ...display, fontSize: 28, color: "#fff"}}>{q.user.replace("@", "").slice(0, 1)}</div>
        <div style={{flex: 1, minWidth: 0}}>
          <div style={{...ui, fontWeight: 800, fontSize: 22, color: "#111"}}>{q.user}</div>
          <div style={{...ui, fontWeight: 500, fontSize: 26, color: "#222", lineHeight: 1.2}}>{q.text}</div>
          <div style={{...ui, fontSize: 20, color: "#888", marginTop: 6}}>♥ {q.likes}</div>
        </div>
      </div>
    );
  };
  const wall = <>{posts.map(card)}{p.title && <div style={{position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", ...display, fontSize: 72, color: "#fff", textShadow: `0 0 30px ${accent}`, opacity: r01(t, 0, 0.2) * (1 - out)}}>{p.title}</div>}</>;
  return hasCutout
    ? <AbsoluteFill><Video style={{filter: `brightness(${1 - 0.35 * (1 - out)})`}} />{wall}<Person /></AbsoluteFill>
    : <AbsoluteFill><Video />{wall}</AbsoluteFill>;
}
