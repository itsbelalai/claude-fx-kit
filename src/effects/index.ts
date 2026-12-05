/* Every effect in the kit. The order here is the order of the Gallery. To add your own effect: make a file like the others
   (a default component + a `meta`), import it here and add it to the list. */
import React from "react";
import PopOut, {meta as m_pop_out} from "./pop-out";
import LayerExplode, {meta as m_layer_explode} from "./layer-explode";
import TitleCardDive, {meta as m_title_card_dive} from "./title-card-dive";
import StickerCutout, {meta as m_sticker_cutout} from "./sticker-cutout";
import CharacterIntro, {meta as m_character_intro} from "./character-intro";
import OrbitRing, {meta as m_orbit_ring} from "./orbit-ring";
import IncomingCall, {meta as m_incoming_call} from "./incoming-call";
import PressFront, {meta as m_press_front} from "./press-front";
import BlowAway, {meta as m_blow_away} from "./blow-away";
import PaperTear, {meta as m_paper_tear} from "./paper-tear";
import LiveCursor, {meta as m_live_cursor} from "./live-cursor";
import WordStamp, {meta as m_word_stamp} from "./word-stamp";
import VhsRewind, {meta as m_vhs_rewind} from "./vhs-rewind";
import PhoneZoom, {meta as m_phone_zoom} from "./phone-zoom";
import VideoBackdrop, {meta as m_video_backdrop} from "./video-backdrop";
import PredictKeys, {meta as m_predict_keys} from "./predict-keys";
import StoryboardDeck, {meta as m_storyboard_deck} from "./storyboard-deck";
import CodeBody, {meta as m_code_body} from "./code-body";
import Shockwave, {meta as m_shockwave} from "./shockwave";
import PostWall, {meta as m_post_wall} from "./post-wall";

export type EffectMeta = {id: string; name: string; duration: number; cutout: boolean; use: string; params: Record<string, string>};
export const EFFECTS: {meta: EffectMeta; Component: React.FC}[] = [
  {meta: m_pop_out, Component: PopOut},
  {meta: m_layer_explode, Component: LayerExplode},
  {meta: m_title_card_dive, Component: TitleCardDive},
  {meta: m_sticker_cutout, Component: StickerCutout},
  {meta: m_character_intro, Component: CharacterIntro},
  {meta: m_orbit_ring, Component: OrbitRing},
  {meta: m_incoming_call, Component: IncomingCall},
  {meta: m_press_front, Component: PressFront},
  {meta: m_blow_away, Component: BlowAway},
  {meta: m_paper_tear, Component: PaperTear},
  {meta: m_live_cursor, Component: LiveCursor},
  {meta: m_word_stamp, Component: WordStamp},
  {meta: m_vhs_rewind, Component: VhsRewind},
  {meta: m_phone_zoom, Component: PhoneZoom},
  {meta: m_video_backdrop, Component: VideoBackdrop},
  {meta: m_predict_keys, Component: PredictKeys},
  {meta: m_storyboard_deck, Component: StoryboardDeck},
  {meta: m_code_body, Component: CodeBody},
  {meta: m_shockwave, Component: Shockwave},
  {meta: m_post_wall, Component: PostWall},
];
export const byId = (id: string) => EFFECTS.find((e) => e.meta.id === id);
