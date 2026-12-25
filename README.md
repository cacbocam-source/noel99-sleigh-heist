# NOEL ’99 — The Midnight Sleigh Heist

[![NOEL ’99, North Pole Edition](public/noel99-cartridge.jpg)](https://noel99-sleigh-heist.netlify.app/)

**[Play the free Christmas game](https://noel99-sleigh-heist.netlify.app/)**

It’s 11:45 on Christmas Eve. Sneak past flashlight patrols, bake cookies, round up the reindeer and reach Santa’s rooftop sleigh. This single-player, 8-bit Christmas adventure has five pixel-art areas and 900 possible patrol seeds. Play in a mobile or desktop browser without signing in.

Open **Credits** on the start or victory screen for the developer’s note, music credits and privacy details.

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

Use Node.js 22 or later. Building the offline game alone takes only Node. The Netlify functions use the pinned Blobs SDK. No credentials are needed for tests.

```sh
npm ci
npm run verify
```

Edit the sources in `src/` and rebuild. The generated `public/index.html` opens offline. The game uses a single animation loop. The opening in `intro.js` uses original artwork embedded from `cover.webp`, with the progress sprites in `markers.js` and the animated box in `gift.js`. Travel, patrols and weather are in `travel.js`, room graphics in `interiors.js` and `winter.js`, and the flight console in `sleigh.js`. The Node tests run all 900 seeds with a simulated browser and verify movement, capture, both escapes, early boarding, flight, replay and audio controls.

Netlify builds from `main`, tests before publishing and serves static files from `public/` plus the functions in `netlify/functions/`. Anyone with the link can play. Best times stay in the browser.

## Hosting and emergency controls

Keep the game alone on a Netlify Free team, with no payment method, paid upgrades or add-ons. If the team runs out of monthly credits, let it pause until renewal. The offline file still works. Keep private contact details out of the repository, including commit metadata. Use a GitHub-provided no-reply address for Git.

Run the checks above before pushing. Bundle related changes into a single release. Use a pull request and a deploy preview for visual checks. On production, documentation and test-only edits skip the publish step when Netlify can compare with its cached revision. All deployable changes must pass the build, privacy scan and tests before publication.

To temporarily take the game offline, open this project in Netlify, choose **Project configuration → Project → Danger zone → Disable project**, then confirm. Choose **Enable project** in the same panel to bring it back. Disabling preserves project settings and Git history. It cannot recall offline copies. Do not delete the project.

## Private play statistics

The production game sends a single header with one of three values to its own site on each round start, replay or win. No names, cookies, player IDs, referrers, scores or location data are submitted by the game. The hosting provider still processes normal network information for delivery, logging and rate limiting. Global Privacy Control and Do Not Track suppress the game events. Offline copies and deploy previews do not send events.

In the project’s Netlify dashboard open **Data & Storage → Blobs → noel99-stats**. Download **report.json** for totals, rates and the most recent 31 active days, or **rounds.csv** for all active UTC days. The private **round-report** function refreshes at 15 minutes past each hour. Run it from the Functions dashboard to refresh immediately. Its log prints a compact summary. No public results endpoint is provided.

* Starts count every new round, including each replay. Visiting the page and watching the intro do not count.
* Completion percentage is successful sleigh flights divided by starts.
* Replay percentage is new rounds after a win divided by finishes. A reload is a fresh start. Missing denominators display as null.

Counts are approximate. They describe activity, not unique people. Filtering, closed tabs, automated requests and games crossing reporting boundaries can skew totals. Each event receives an unrelated server-side file key. Closed days are summarized and those temporary files removed in bounded batches. Daily totals have no player history.
