/* VIDEO BACKDROP: the room behind the person is swapped for another video or picture, no green screen.
   Use it for: B-roll behind you. Put the clip/picture in public/ and pass it as "media"; without one, a moving neon grid is drawn. Needs the cutout. */
import React from "react";
import {AbsoluteFill, Img, OffthreadVideo, staticFile} from "remotion";
import {Person, Video, io, r01, rgba, useFx} from "../kit";

export const meta = {id: "video-backdrop", name: "Video backdrop", duration: 3.0, cutout: true, use: "B-roll behind you, no green screen",
  params: {media: "video or image file in public/ to put behind the person (optional)"}};

const Grid: React.FC = () => {
  const {t, accent} = useFx();
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #0B0620 0%, #2A0B3D 45%, ${rgba(accent, 0.9)} 62%, #120420 63%)`}}>
      <div style={{position: "absolute", left: 540, top: 820, width: 520, height: 520, marginLeft: -260, borderRadius: 260, background: `linear-gradient(180deg, #FFD36B, ${accent})`, opacity: 0.9,
        maskImage: "repeating-linear-gradient(180deg, #000 0 26px, transparent 26px 36px)", WebkitMaskImage: "repeating-linear-gradient(180deg, #000 0 26px, transparent 26px 36px)"}} />
      <div style={{position: "absolute", left: -600, right: -600, top: 1210, height: 900, transform: "perspective(500px) rotateX(62deg)", transformOrigin: "50% 0",
        backgroundImage: `linear-gradient(${rgba(accent, 0.9)} 3px, transparent 3px), linear-gradient(90deg, ${rgba(accent, 0.9)} 3px, transparent 3px)`, backgroundSize: "90px 90px",
        backgroundPosition: `0 ${(t * 160) % 90}px`}} />
    </AbsoluteFill>
  );
};

export default function VideoBackdrop() {
  const {t, d, p} = useFx();
  const wipe = r01(t, 0, 0.3, io) * (1 - r01(t, d - 0.25, d, io));   // the new background wipes in from the left
  const media = p.media as string | undefined;
  return (
    <AbsoluteFill>
      <Video />
      <div style={{position: "absolute", inset: 0, clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)`}}>
        {media ? (/\.(mp4|mov|webm)$/i.test(media) ? <OffthreadVideo src={staticFile(media)} muted style={{position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover"}} />
          : <Img src={staticFile(media)} style={{position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover"}} />) : <Grid />}
      </div>
      <Person />
    </AbsoluteFill>
  );
}
