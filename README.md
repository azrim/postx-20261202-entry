# Gravity Flip — a game built from one prompt

This is my entry for the make.fun bounty "The agent builds a game from one prompt"
(2 December 2026). The video shows an AI coding agent turning a single line of
prompt into a playable browser game, then shows the game actually running.

## The game

**Gravity Flip.** A little robot runs on its own across a neon track. Spikes sit on
the floor and hang from the ceiling. One button (SPACE, click, or tap) flips
gravity, so the robot runs on the ceiling instead. Don't touch a spike.

- One file: `game.html`. Open it in any browser, no build step, no server.
- Score is distance in metres. Speed rises as you run further.
- `game.html?auto=1` turns on a small autopilot that plays the game itself,
  which is how the video's gameplay footage was recorded.

## The video

The posted video is about 35 seconds, 16:9:

1. The one-line prompt, typed out.
2. The agent working: the build steps appearing in a terminal.
3. Real gameplay footage of Gravity Flip, recorded from this game in this
   session, with the autopilot surviving the whole clip.
4. make.fun's referral end card, with the referral code typed into its field.

## The entry

`POST.json` holds the address of the X post carrying the video. `main.ts`
copies that file to the output directory, which is all the program does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

The game is the fun part. The post is the entry.
