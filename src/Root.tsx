import React from "react";
import {CalculateMetadataFunction, Composition, staticFile} from "remotion";
import {getVideoMetadata} from "@remotion/media-utils";
import edit from "../edit.json";
import {Cutout, EditFile, KitProps} from "./kit";
import {MyEdit} from "./MyEdit";
import {Gallery, galleryFrames} from "./Gallery";

const FPS = 30;

/* reads the video length and the cutout info before rendering */
const load = async (e: EditFile) => {
  let seconds: number;
  try { seconds = (await getVideoMetadata(staticFile(e.video))).durationInSeconds; }
  catch { throw new Error(`Can't open public/${e.video}. Put your video in the public folder and set "video" in edit.json to its file name.`); }
  let cutout: Cutout = null;
  try {
    const r = await fetch(staticFile("cutout/info.json"));
    if (r.ok) { const c = await r.json(); if (c.video === e.video) cutout = c; }   // a cutout of another video doesn't count
  } catch { /* no cutout yet */ }
  return {seconds, cutout};
};

const editMeta: CalculateMetadataFunction<KitProps> = async ({props}) => {
  const {seconds, cutout} = await load(edit as EditFile);
  const frames = Math.max(1, Math.floor(seconds * FPS));
  return {durationInFrames: frames, props: {...props, edit: edit as EditFile, cutout, videoFrames: frames}};
};
const galleryMeta: CalculateMetadataFunction<KitProps> = async ({props}) => {
  const {seconds, cutout} = await load(edit as EditFile);
  return {durationInFrames: galleryFrames(FPS), props: {...props, edit: edit as EditFile, cutout, videoFrames: Math.max(1, Math.floor(seconds * FPS))}};
};

const empty: KitProps = {edit: edit as EditFile, cutout: null, videoFrames: 1};
export const Root: React.FC = () => (
  <>
    {/* your video with the effects listed in edit.json */}
    <Composition id="MyEdit" component={MyEdit} fps={FPS} width={1080} height={1920} durationInFrames={1} defaultProps={empty} calculateMetadata={editMeta} />
    {/* all 20 effects back to back on your video, with their names: a preview of the whole kit */}
    <Composition id="Gallery" component={Gallery} fps={FPS} width={1080} height={1920} durationInFrames={1} defaultProps={empty} calculateMetadata={galleryMeta} />
  </>
);
