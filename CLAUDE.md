# Claude FX Kit: notes for Claude Code

This folder is a small Remotion project. It puts video effects on top of a person's vertical (9:16) talking video.
The person using it usually isn't a developer. Do the work for them, in plain words, and render so they can watch the result.

## How it works
- The user's video goes in `public/` (default name `my-video.mp4`). `edit.json` names it in `"video"`.
- `edit.json` → `"effects"` is the timeline. Each entry is `{"effect": "<id>", "at": <seconds>, "duration": <seconds, optional>, ...params}`.
  To add, move or change an effect, edit this file. Don't change the effect code unless the user asks for a new look.
- `"accent"` in `edit.json` is the main effect color (default `#FF6A00`).
- Effects marked **cutout** need the person cut out first. Run `python3 scripts/cutout.py` (or `.venv/bin/python scripts/cutout.py` if a venv exists).
  It writes `public/cutout/person.webm`, `plate.jpg` and `info.json`. Run it again whenever the video changes. It takes a few minutes, so tell the user.
- The code lives in `src/kit.tsx` (shared helpers: `useFx`, `Video`, `Person`, `Plate`, `Frozen`), `src/effects/<id>.tsx` (one file per effect,
  each with a `meta` block listing its parameters) and `src/effects/index.ts` (the list).

## Commands
- Setup: `npm install`, then `python3 -m venv .venv && .venv/bin/pip install -r scripts/requirements.txt`. Needs Node.js 18+, Python 3.9+ and ffmpeg (on a Mac: `brew install node ffmpeg`).
- Preview in the browser: `npm run studio`
- Render the edit: `npx remotion render src/index.ts MyEdit out/my-edit.mp4` (use `--frames=a-b` to check one part quickly)
- Render all 20 effects back to back: `npx remotion render src/index.ts Gallery out/gallery.mp4`

## The effects (id · default length · cutout? · use it for · parameters)
| id | sec | cutout | use it for | parameters |
|---|---|---|---|---|
| pop-out | 2.5 | yes | the first second, so people stop scrolling | none |
| layer-explode | 2.8 | yes | showing how something's made | `middle`, `labels` [3] |
| title-card-dive | 2.0 | no | between chapters | `label` |
| sticker-cutout | 1.8 | yes | introducing yourself | `color` |
| character-intro | 1.9 | yes | when a guest walks in | `tag`, `name`, `role`, `stats` [[label, 0..1]] |
| orbit-ring | 2.6 | yes | before you get into a topic | `text` |
| incoming-call | 2.2 | no | when the video starts to drag | `caller`, `status`, `declined` |
| press-front | 1.8 | no | big news | `paper`, `headline`, `subhead` |
| blow-away | 1.5 | yes | leaving a scene | none |
| paper-tear | 1.3 | no | coming back in (right after blow-away) | `paper`, `headline`, `subhead` |
| live-cursor | 2.0 | no | pointing things out | `label`, `color` |
| word-stamp | 1.6 | no* | the one word that matters | `text`, `color`, `front` |
| vhs-rewind | 1.6 | no | "wait, go back" | `speed` |
| phone-zoom | 2.6 | no | app demos | `screen` (file in public/), `app`, `message` |
| video-backdrop | 3.0 | yes | B-roll behind you | `media` (file in public/) |
| predict-keys | 2.6 | no | typing a prompt | `typed`, `suggestion` |
| storyboard-deck | 2.8 | no | steps and plans | `steps` [labels], `gap` |
| code-body | 2.4 | yes | tech topics | `code` |
| shockwave | 1.4 | no | big statements | `text` |
| post-wall | 2.8 | no* | social proof | `posts` [{user, text, likes}], `title` |

\* works without the cutout, but looks better with it (the word / posts go behind the person).

## Good habits
- Times: the user may say "at 0:12" or "when I say *free*". For a spoken word, find its time by transcribing.
  Install faster-whisper in the venv if needed, transcribe with word timestamps, and put the effect on that word.
- Don't stack two full-screen effects at the same moment. Leave the person's live face on screen between effects.
- After a change, render only that part (`--frames`) and tell the user where the file is. Render the whole edit at the end.
- If a render fails with "needs the cut-out person", run the cutout step and render again.
