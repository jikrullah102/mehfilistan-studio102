# Mehfilistan content studio

Event management company (Bangla audience). Reply to the owner in Bangla.

## Goal
Each day: 1 main video (~2 min, 16:9) and 2 reels (30-60 s, 9:16). Script first, then animation. Topics: `scripts/`.
Services: stage decoration, LED, sound, lighting, branding, media coverage, documentary, volunteers.

## Owner's decisions
- Approved style: reel01 / reel02 / main01. Premium, precise, cream world, colours and shapes from the logo. The logo's red circle is the hero ball that triggers each build and becomes the logo's circle on the end card.
- Colours: cream #EDE1C4, maroon #AB2C37, amber #F9A41B, red #EF3C39, ink #21110d. Dark maroon only for lighting and celebration moments.
- Mood: joy and excitement, not sad or emotional.
- Music: the owner supplies it. Only duff and vocals, no instruments. `music/mehfilistan_theme_*` is a temporary stand-in (88 BPM; scenes are cut to its bars).
- Voice: the text-to-speech voices were rejected. Put all words on screen until the owner sends a recording.
- Never invent numbers, clients, reviews or prices.

## How it works
- `studio/lib.js`: venue, lights, logo, text, ball, end card. `pose({t,b,D,nt})` shows the venue; `D` holds each element's start time in seconds, `nt` is night (0-1).
- A film is `studio/<name>.js`: sets `window.FILM`, exports nothing, defines `window.seek(t)`, sets `window.ready`. Names starting with `main` render at 1920x1080, others at 1080x1920.
- `reel01` is standalone in `studio/reel01/`.
- Test: `bash sheet.sh <film> <outdir> <bars,..> <bars,..> 6x2` makes a contact sheet; times are in bars (2.727 s). Not for reel01.
- Render: `bash produce.sh <film> <frames> <music.mp3>`. Frames are resumed, so move old frames out of `render/<film>` after changing a scene.
- Check Bangla conjuncts and text overlap at full size before sending.
