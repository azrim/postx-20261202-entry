# Agent notes — Gravity Flip entry

## What this is

A make.fun Post-X entry. The video shows an AI agent building a tiny browser
game from one prompt and then shows the game running. The post on X is the
entry; this repo hands in the post's address.

## Files

- `game.html` — the game itself. Self-contained, no dependencies. Open it in a
  browser to play; add `?auto=1` to watch the autopilot play it.
- `POST.json` — the X post's address, `{"url": "https://x.com/<handle>/status/<id>"}`.
- `main.ts` — copies `POST.json` into the output directory. Nothing else.
- `README.md` — the human-readable version of this note.

## How the video was made

All in the build session, in this order:

1. Read the bounty's rules and decided the creative: one prompt on screen,
   the agent working in a terminal, then real gameplay, ending on make.fun's
   referral end card with the code typed in.
2. Wrote `game.html` fresh in the session (a gravity-flip runner, not a copy
   of any earlier entry).
3. Rendered the intro scenes and captured real gameplay frames from the game
   with headless Chrome over its debug protocol, then assembled the video
   with ffmpeg, 16:9, about 35 seconds.
4. Fetched the referral end card fresh from make.fun's press manifest and
   laid the code `ywdgmx3a` into its field.
5. Handed the finished video and the post text to the person to publish from
   @MjMarithe, then wrote the post's address into `POST.json` here.

## Run the program

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It prints nothing on success and leaves `out/POST.json` byte for byte equal
to this directory's `POST.json`. Run it twice and diff the outputs to check
the program is deterministic.
