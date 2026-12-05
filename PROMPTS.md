# The prompt for each effect

Every effect has two prompts:

- **Use it:** paste it into Claude Code inside this kit. Change the time and the words in [brackets].
- **From scratch:** the full prompt that builds the effect in any Remotion project, without the kit. Use it if you want to learn how it's made, or make your own version.

The "from scratch" prompts assume a vertical 1080×1920 video. Some need the person cut out as a transparent video (`person.webm`). The kit's `scripts/cutout.py` makes one from any video.

---

## 1. Pop out · the first second, so people stop scrolling

**Use it**
```
Add a pop out at [0:00.3] for [2.5] seconds.
```

**From scratch**
```
In my Remotion project, make a "Pop out" effect for my vertical video (1080x1920). I have my video and a cut-out of me with a transparent background (person.webm), both the same length.
Over 0.22 s with a slight overshoot, the full shot shrinks into a framed photo: white border, rounded corners, a soft shadow. The photo spans x 100–980, from 170 px below the top of my hair down to y 1520.
My head breaks out over the top edge of the photo: draw the cut-out on top, clipped so it shows inside the photo and anywhere above its top edge.
Behind the photo, show the same video blurred (30 px) and darkened by half, so the screen never looks empty.
While it holds, slowly rotate the photo from -2.5° to -0.5° and scale it up 4%. In the last 0.12 s it grows back to the full shot.
Make the start time and length props.
```

## 2. Layer explode · showing how something's made

**Use it**
```
Add a layer explode at [0:08] for [2.8] seconds. Middle layer word: [LAYERS].
```

**From scratch**
```
Make a "Layer explode" effect in Remotion for my 1080x1920 video, using my cut-out (person.webm).
The shot turns in 3D (rotateY -34°, rotateX 7°, scale 0.64) and splits into three layers spread along Z:
the background (the full video, blurred and darker, with a white outline, at -460), a graphics layer (a big glowing orange word "LAYERS" at the top, with a dashed outline, at -150), and me (the cut-out, at +170).
Small labels name each layer: BACKGROUND, GRAPHICS, YOU.
Fan out over the first 42% of the effect, hold, and snap back together over the last 32%. Use perspective 2000 and ease in-out.
```

## 3. Title card dive · between chapters

**Use it**
```
Add a title card dive at [0:11] that says [CHAPTER 02].
```

**From scratch**
```
Make a "Title card dive" in Remotion for my 1080x1920 video.
The screen turns almost black (#0E0E10) except a 420x520 rounded window over my face with a 6 px orange outline. Under the window: "CHAPTER 01" in spaced-out caps, plus a small "● REC 00:00:04:xx" timecode that counts.
Add faint scan lines over everything. After 38% of the effect, the camera dives through the window: scale the whole card up to 9x around the window centre with an ease-in, until only the live video is left.
Make the chapter text a prop.
```

## 4. Sticker cutout · introducing yourself

**Use it**
```
Add a sticker cutout at [0:14].
```

**From scratch**
```
Make a "Sticker cutout" in Remotion with my cut-out (person.webm).
On the start frame, freeze me and turn me into a sticker: a thick white outline around my shape (SVG filter: dilate the alpha by 16 px, fill it white, put me on top) and a hard drop shadow.
The sticker slaps onto an orange background with a black halftone dot pattern: it starts big (1.45x) and tilted -12°, then lands at 0.86x and -4° in 0.16 s with an overshoot.
Hold, then fade out in the last 0.1 s.
```

## 5. Character intro · when a guest walks in

**Use it**
```
Add a character intro at [0:16]. Name [YOUR NAME], role [CREATOR].
```

**From scratch**
```
Make a video-game "Character intro" in Remotion with my video and cut-out (person.webm).
Freeze the frame. The background turns grey and darker. A wide orange slash (rotated -14°) wipes in behind me. Then the frozen cut-out of me sits on top with a shadow.
A dark card slides in from the left with an orange left border: "PLAYER 1", my name huge, my role, and three stat bars that fill one after another (POWER 95%, SPEED 80%, EDITING HOURS 8% in red).
Fade out in the last 0.1 s. Make the name, role and stats props.
```

## 6. Orbit ring · before you get into a topic

**Use it**
```
Add an orbit ring at [0:18] with the words [CLAUDE · EFFECTS ·].
```

**From scratch**
```
Make an "Orbit ring" in Remotion with my cut-out (person.webm): letters of a phrase circle my head in 3D.
Put about 36 characters evenly on an ellipse (radius 400 px across, 70 px deep) around my head, near the top of my hair. Spin them about 2.6 rad/s so the front half reads left to right.
Letters in the back half are white, smaller and dimmer, drawn BEHIND the cut-out. Letters in the front half are orange with a glow, drawn IN FRONT of it. Each letter turns with the ring.
The ring pops open in 0.18 s and closes in the last 0.1 s.
```

## 7. Incoming call · when the video starts to drag

**Use it**
```
Add an incoming call at [0:26] from [Claude].
```

**From scratch**
```
Make an "Incoming call" banner in Remotion, like a phone notification.
A dark rounded bar (1020x170, near the top) drops in with an overshoot: a round orange avatar with the caller's initial, the caller's name, "Incoming call…", and red decline + green accept buttons.
At 55% of the effect the red button gets pressed (scales down). At 62% the buttons disappear and the line turns red: "Call declined". In the last 0.14 s the banner flies back up.
Make the caller name a prop.
```

## 8. Press front · big news

**Use it**
```
Add a press front at [0:28] with the headline [BIG NEWS, JUST DROPPED].
```

**From scratch**
```
Make a "Press front" effect in Remotion: I land on the front page of a newspaper that spins in.
Build a cream page (980x1420): masthead "The Daily Reel" in a heavy serif with a double rule, a dateline row (VOL. 1 · EXTRA EDITION · FREE), a huge headline, an italic subhead, a black-and-white high-contrast halftone photo of me from my live video (cropped on my face), and grey bars as text columns.
On a dark background the page spins in from a full 360° turn and 0.15x scale to full size in 0.3 s, holds, and fades out at the end.
Make the paper name, headline and subhead props.
```

## 9. Blow away · leaving a scene

**Use it**
```
Add a blow away at [0:32], then a paper tear right when it ends.
```

**From scratch**
```
Make a "Blow away" effect in Remotion: I crumble into dust and the wind carries it off to the right, leaving the empty room.
Behind everything, show a picture of the room without me (make it once with OpenCV: inpaint my shape on a middle frame and soften the filled area).
On top, freeze my cut-out and hide it cell by cell (24 px cells as an SVG clipPath). Each cell leaves at a time that grows from my left edge to my right edge, plus some randomness. Everything is gone by 80% of the effect.
At the same time, about 700 small ash-colored grains start inside my body outline and fly right and up, faster as they go (position ∝ t^1.6), wobbling and fading out.
```

## 10. Paper tear · coming back in

**Use it**
```
Add a paper tear at [0:33] with the headline [WE'RE BACK].
```

**From scratch**
```
Make a "Paper tear" in Remotion. A newspaper page slams over the screen (scale 1.12 → 1 in 0.12 s). Then, from 0.42 s, it tears down the middle along a jagged diagonal line.
The two halves (each clipped with a polygon along the tear) slide apart left and right, fall, and rotate ±18° with an ease-in, until the live video underneath is all that's left.
Use the same page as "Press front" so the two work as a pair.
```

## 11. Live cursor · pointing things out

**Use it**
```
Add a live cursor at [0:05] with the tag [Claude].
```

**From scratch**
```
Make a "Live cursor" in Remotion: a macOS-style white arrow pointer glides in from the bottom right to the top-left corner of my head, then drags a blue selection box (3 px border, light blue fill, white square handles on the corners) around my head and shoulders.
A blue pill above the box shows its live size ("412 × 690"). A small orange name tag ("Claude") follows the pointer like a multiplayer cursor. Fade in and out at the ends.
```

## 12. Word stamp · the one word that matters

**Use it**
```
Add a word stamp that says [FREE] at [0:38].
```

**From scratch**
```
Make a "Word stamp" in Remotion: one big word slams onto the wall behind me like an ink stamp.
The word sits in a thick rounded border, tilted -7°, and lands from 2.4x to 1x in 0.1 s with a small camera punch (the whole frame scales up 4% and back).
Give the ink a worn texture with an SVG filter (fractal noise turned into small holes). If I have a cut-out (person.webm), draw it on top so the stamp is behind me. Fade out at the end. Make the word and color props.
```

## 13. VHS rewind · "wait, go back"

**Use it**
```
Add a VHS rewind at [0:20].
```

**From scratch**
```
Make a "VHS rewind" in Remotion: my video plays backwards at 3x like an old tape.
Freeze the timeline and step the video's start position backwards every frame. Split the color channels (red shifted right, green and blue shifted left) with an SVG filter, lower the saturation a bit, add dark scan lines, and a bright tracking band that rolls down the screen.
Big white monospace "◀◀ REWIND" at the top left, blinking slightly, and a tape counter at the bottom right.
```

## 14. Phone zoom · app demos

**Use it**
```
Add a phone zoom at [0:12] showing [my-app.png] (put the file in the public folder first).
```

**From scratch**
```
Make a "Phone zoom" in Remotion: a phone slides in next to me, then the camera zooms into its screen.
A black phone (rounded corners, a notch) slides in from the right with a tilt and an overshoot. Its screen shows a screenshot or screen recording (a prop).
From 38% to 72% of the effect, zoom and move the phone until its screen fills the frame, while the video behind blurs and darkens. In the last 0.18 s zoom back out.
If no screen file is given, draw a simple dark chat app where a message types itself and a reply appears.
```

## 15. Video backdrop · B-roll behind you, no green screen

**Use it**
```
Add a video backdrop at [0:22] with [city.mp4] behind me (put the file in the public folder first).
```

**From scratch**
```
Make a "Video backdrop" in Remotion: swap the room behind me for another video or picture, no green screen.
Layers: my video, then the new background revealed with a left-to-right wipe (0.3 s in, 0.25 s out), then my cut-out (person.webm) on top so I stay in front.
If no background file is given, draw a synthwave scene: a purple-to-orange sky, a striped sun, and an orange grid floor in perspective that scrolls toward the camera.
```

## 16. Predict keys · typing a prompt

**Use it**
```
Add predict keys at [0:09]: typed [make my intro], suggestion [ pop out in the first second].
```

**From scratch**
```
Make a "Predict keys" effect in Remotion: a dark rounded prompt box rises into the lower third.
A line types itself letter by letter with a blinking orange cursor. Then a grey autocomplete suggestion appears after it, with a "Tab to accept" key hint.
The Tab key gets pressed: the suggestion turns white, the box border turns orange, and the round send button lights up orange. Fade out at the end. Make the typed text and the suggestion props.
```

## 17. Storyboard deck · steps and plans

**Use it**
```
Add a storyboard deck at [0:30] with the steps [HOOK, POINT, PROOF, CTA].
```

**From scratch**
```
Make a "Storyboard deck" in Remotion: the full shot shrinks into a 9:16 card with a white border, then more cards fan out from it like a hand of playing cards.
Each card shows a frozen frame from my video a bit later than the one before (every 1.5 s), a big orange number (01, 02…) in the corner and a label bar at the bottom (HOOK, POINT, PROOF, CTA).
Use a dark dotted background and a "THE PLAN" title. The cards fan out one after another with an overshoot, and the whole deck fades at the end.
```

## 18. Code body · tech topics

**Use it**
```
Add a code body at [0:24].
```

**From scratch**
```
Make a "Code body" effect in Remotion with my cut-out (person.webm): I turn into a silhouette made of scrolling code.
Darken and desaturate the room. Draw my shape black with an orange glow around the edge.
Fill my shape with scrolling monospace code lines (white, orange and light blue). To keep the code only inside my shape: in an isolated group, draw my cut-out as a pure white silhouette, multiply the code layer over it, then add the whole group with "screen" blending.
Fade in and out over 0.25 s.
```

## 19. Shockwave · big statements

**Use it**
```
Add a shockwave at [0:15] with the word [BOOM].
```

**From scratch**
```
Make a "Shockwave" in Remotion: three rings (white, orange, white) blast out from my face one after another, from 60 px to 1500 px. They start thick and get thin as they go (ease-out) and fade.
At the same moment: a quick camera punch (scale up 7% and back in 0.3 s, more saturated), and a short radial white flash from my face.
Optionally, a word slams in at the bottom with a glow. Make the word a prop.
```

## 20. Post wall · social proof

**Use it**
```
Add a post wall at [0:35] with the title [1,240 COMMENTS].
```

**From scratch**
```
Make a "Post wall" in Remotion: white comment cards pop up one after another on the wall behind me.
Each card has a round colored avatar with an initial, a @username, a short comment and a like count, and is tilted slightly at random. Place 8 of them around the frame.
Darken the room a little, and draw my cut-out (person.webm) on top so the cards are behind me. An optional counter title at the top. Make the posts a prop.
```
