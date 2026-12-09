# Claude FX Kit: 20 video effects, no After Effects

**بالعربي:** [README.ar.md](README.ar.md)

These are the effects from my video, plus 10 more I didn't show. **Claude Code built every one.** They're code, so they run on your own video, on your computer, and you change them in plain words.

| | | | |
|---|---|---|---|
| 1. Pop out | 6. Orbit ring | 11. Live cursor | 16. Predict keys |
| 2. Layer explode | 7. Incoming call | 12. Word stamp | 17. Storyboard deck |
| 3. Title card dive | 8. Press front | 13. VHS rewind | 18. Code body |
| 4. Sticker cutout | 9. Blow away | 14. Phone zoom | 19. Shockwave |
| 5. Character intro | 10. Paper tear | 15. Video backdrop | 20. Post wall |

What each one is for, and the exact prompt for each: **[PROMPTS.md](PROMPTS.md)**.

Works best on a **vertical (9:16) talking video** filmed on a fixed camera (tripod or desk), one person in frame.

---

## 1. Get it

On this page, click the green **Code** button, then **Download ZIP**, and unzip it.

## 2. Open it in Claude

You need the **Claude desktop app** on a **paid plan**. Open the **Code** tab, choose the unzipped folder, and send:

```
Set up this kit for me. Install everything it needs (Node.js, ffmpeg and the Python packages).
```

## 3. Add your video

Put your video in the **public** folder and name it `my-video.mp4`. Then send:

```
Run the cutout step on my video.
```

This cuts you out from the background, once per video. Half of the effects need it. It takes a few minutes, and nothing gets uploaded.

## 4. See all 20 on your video

```
Render the gallery.
```

You get `out/gallery.mp4`: every effect on your own video, one after another, with its name.

## 5. Put effects where you want them

Copy prompts from [PROMPTS.md](PROMPTS.md), change the times, and send them. For example:

```
Add a pop out at 0:00.3, an orbit ring at 0:06 with the words "MY TOPIC ·", and a word stamp that says FREE when I say "free". Then render my edit.
```

You get `out/my-edit.mp4`. Keep asking in plain words: "move the orbit ring 2 seconds later", "make the color blue", "put my name on the character intro".

## 6. Make your own effect

Every effect also has a **from scratch** prompt in PROMPTS.md: the full prompt that builds it without this kit. Change it and you have a new effect.

---

## What's inside

- `edit.json`: your timeline (which effect, when, how long, what text). Claude edits this for you.
- `src/effects/`: one file per effect.
- `scripts/cutout.py`: the cutout step.
- `CLAUDE.md`: notes that teach Claude Code how the kit works, so your prompts can stay short.

## Credits and licenses

- The kit's code: MIT, free to use and change.
- [Remotion](https://www.remotion.dev) renders the video. It's free for individuals and companies of up to 3 people; bigger companies need a [Remotion company license](https://www.remotion.dev/license).
- The cutout step uses [Robust Video Matting](https://github.com/PeterL1n/RobustVideoMatting) (GPL-3.0). Its model is downloaded from the official release the first time you run it.
- Font: [Archivo](https://fonts.google.com/specimen/Archivo) (SIL Open Font License).

Made by [@itsbelal.ai](https://www.instagram.com/itsbelal.ai/). Follow for more tools like this.
