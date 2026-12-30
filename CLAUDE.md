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
- Ten-day plan: days 7-10 are scripted in `scripts/day07.md` to `day10.md` (documentary, stage, branding, lighting), each with on-screen text, spoken version, set, thumbnail hook and caption. Not animated yet.
- Voice films: follow `scripts/voice_style.md` (pace and structure of the owner's sample; words appear as they are spoken). Never copy the sample's voice, art or text.
- Every video must look different from the others: its own set, backdrop shape and content. Only the colours, logo and overall finish stay the same.
- Scale: the owner runs very large programmes. Backdrops must be huge (60-90 m wide sets, fields of chairs). Use the sets in `studio/grand.js`, or add a new one; do not reuse the small day-one venue.
- Media coverage means getting the event into newspapers and onto TV news. It is not filming. Highlight it well; never show real papers' or channels' names. Documentary is the filming service.
- End card: mehfilistan.com goes in a straight line below, never vertical at the side of the logo.
- Never invent numbers, clients, reviews or prices.

## How it works
- `studio/lib.js`: venue, lights, logo, text, ball, end card. `pose({t,b,D,nt})` shows the venue; `D` holds each element's start time in seconds, `nt` is night (0-1).
- `studio/grand.js`: large sets `arena()` (round screen, reel03), `palace()` (arcade and domes, reel04), `shell()` (concentric arcs, main02), plus `air`, `seats`, `banner`, `beams`, `confetti`, `led`, `plan`. Call `scale(true)` for them, `scale(false)` for small props.
- `studio/news.js`: `folds()` (folded-paper backdrop, main03), `umbrellas()` (reel05), `tvwall()` (reel06), plus printing press, newspaper stacks, TV, people, `photo()` and `glide()` camera path.
- `studio/kit.js`: skeleton for new films (`setup(layout)`, `film({...})`, `ground`, `screen`, `crowd`, `ripples`, `pop`). Start new films from it.
- Used sets, do not repeat: `sets4.js` fan (main04), equaliser (reel07), ribbons (reel08); `sets5.js` hive (main05), portal (reel09), drapes (reel10); `sets6.js` scallops (main06), avenue (reel11), chevrons (reel12).
- Thumbnails: every video gets one. Add a row to `studio/thumbs.json` (short hook, key phrase starts with `*`), then `node thumb.cjs ../output/thumbnails <name>`.
- `studio/queue.sh - <film>...` renders several films in turn.
- `studio/press.js`: newspaper and TV news cards for media coverage scenes (used in reel01, main01).
- A film is `studio/<name>.js`: sets `window.FILM`, exports nothing, defines `window.seek(t)`, sets `window.ready`. Names starting with `main` render at 1920x1080, others at 1080x1920.
- `reel01` is standalone in `studio/reel01/`.
- Test: `bash sheet.sh <film> <outdir> <bars,..> <bars,..> 6x2` makes a contact sheet; times are in bars (2.727 s). Not for reel01.
- Render: `bash produce.sh <film> <frames> <music.mp3>`. Frames are resumed, so move old frames out of `render/<film>` after changing a scene.
- Check Bangla conjuncts and text overlap at full size before sending.
