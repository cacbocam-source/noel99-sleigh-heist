# NOEL ’99 — The Midnight Sleigh Heist

[Play on Netlify](https://noel99-sleigh-heist.netlify.app/)

The illustrated cartridge cover stays up for seven seconds. Seven pixel presents light up, then the gift opens into a starfield and the flight takes you to the menu. Tap **Skip intro** or press Escape, Enter or Space to go directly to the briefing. If your browser asks, tap **Open with music** to start the countdown and orchestra together. **Silent intro** plays just the animation. The game timer and chiptune start when you choose Play. Reduced motion keeps the wrapping countdown and replaces the flight with a fade.

Turn your phone sideways. Walk through marked exits with the directional pad, arrow keys or WASD. Tap A or press E or Space to interact. Use B, F or Shift to throw snowballs or carrots.

## Christmas Eve

1. Check the living room TV. Walk left into the kitchen, take the fuse and return to the breaker. Tap the colors or press 1, 2 and 3. Escape closes the puzzle. Light the beacon in the yard.
2. Collect dough, stop the oven timer in the green zone and serve the cookies by the fire. Stoking the fire restores warmth.
3. Walk down into the yard. Deep snow slows you. Dig for the three sleigh parts. Snowballs freeze gremlins.
4. Walk right to the paddock and toss carrots into the green hitch. The two scouts in the yard are separate from your team.
5. Climb the ladder at the upper right of the yard. Approach the sleigh to board. If the checklist is incomplete, B or Escape returns you to the roof. Use A to launch when ready. The flight animation is excluded from your score.

Two parents patrol each of the living room and yard. Each has a separate random sequence derived from the round seed. Amber beams can catch you. Mint beams indicate a grace period. Spend a wish in Christmas Morning Jail or wait five seconds. Each round starts with one wish. Each Easter egg earns another.

The sleigh radar is a fictional local simulation inspired by holiday tracking displays. It uses no live NORAD feed, location data or external requests.

## Sound

The opening uses the first phrase of [Joy to the World, no. 1 in the 1915 hymnal](https://hymnary.org/hymn/JW1915/1), rendered with orchestral instrument samples. The 12-second stereo MP3 is embedded in the build. The opening switch mutes only the orchestra. Skipping stops playback, and backgrounding pauses the opening.

The in-game music switch controls an 8-bit rendering of the public-domain refrain of James Lord Pierpont’s **Jingle Bells**, using MIDI note numbers and a pulse-wave instrument. The historical reference is *College Songs*, edited by Henry Randall Waite, Boston, Oliver Ditson, 1887, p. 70, identified in [Theatre Survey, note 72](https://doi.org/10.1017/S0040557417000291). No recording or external music service is used. SFX is independent.

## Build and test

Use Node.js 22 or later. No installation or credentials are needed.

```sh
node build.cjs
node tests/game.cjs
```

Edit the sources in `src/` and rebuild. The generated `public/index.html` opens offline. The game uses a single animation loop. The opening in `intro.js` uses original artwork embedded from `cover.webp`, with the progress sprites in `markers.js` and the animated box in `gift.js`. Travel, patrols and weather are in `travel.js`, room graphics in `interiors.js` and `winter.js`, and the flight console in `sleigh.js`. The Node tests run all 900 seeds with a simulated browser and verify movement, capture, both escapes, early boarding, flight, replay and audio controls.

Netlify builds from `main`, tests before publishing and serves only `public/`. Anyone with the link can play. Best times stay in the browser.
