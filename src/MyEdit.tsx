/* Your video, with every effect from edit.json placed on top at its time. */
import React from "react";
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useVideoConfig} from "remotion";
import {FxProvider, KitProps, KitProvider, useFonts} from "./kit";
import {EFFECTS, byId} from "./effects";

export const MyEdit: React.FC<KitProps> = ({edit, cutout, videoFrames}) => {
  useFonts();
  const {fps} = useVideoConfig();
  return (
    <KitProvider value={{video: edit.video, cutout, accent: edit.accent ?? "#FF6A00", videoFrames}}>
      <AbsoluteFill style={{background: "#000"}}>
        <OffthreadVideo src={staticFile(edit.video)} style={{position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover"}} />
        {edit.effects.map((e, i) => {
          const fx = byId(e.effect);
          if (!fx) throw new Error(`Unknown effect "${e.effect}" in edit.json. Use one of: ${EFFECTS.map((x) => x.meta.id).join(", ")}`);
          const from = Math.round(e.at * fps), d = e.duration ?? fx.meta.duration;
          return (
            <Sequence key={i} from={from} durationInFrames={Math.max(1, Math.round(d * fps))} name={`${fx.meta.name} @ ${e.at}s`}>
              <FxProvider value={{start: from, at: e.at, d, params: e}}><fx.Component /></FxProvider>
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </KitProvider>
  );
};
