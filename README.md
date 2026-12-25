# NOEL ’99 — The Midnight Sleigh Heist

[Play on Netlify](https://noel99-sleigh-heist.netlify.app/)

Turn your phone sideways for a wider view. Walk up to a door or object, then tap A. Tap B to toss a snowball or carrot. Keyboard players can use arrows or WASD, E or Space to act, and F or Shift to toss. Press 1, 2 and 3 for the breaker switches. Escape cancels the puzzle.

## Christmas Morning Jail

If the flashlight catches you, the clock keeps running. Spend a wish with A, E, Space or the gold button to lift the candy-cane gate, or wait five seconds. Each run starts with one wish. Each new Easter egg adds another. The mint-colored flashlight gives you three seconds to get away.

## Audio

Play starts a quiet 8-bit loop of Franz Xaver Gruber’s public-domain melody **Silent Night** (STILLE NACHT, 1818). The historical reference is *Hymnal and Order of Service*, [1901 edition, number 29](https://hymnary.org/hymn/HOoS1901/29). The game renders the traditional melody as a quantized pulse wave in the browser. It uses no downloaded recording. Music and sound effects have independent switches. The music stops on victory and when the tab is hidden.

## Build and test

Use Node.js 22 or later. No package installation, credentials or external services are needed.

```sh
node build.cjs
node tests/game.cjs
```

Open the generated `public/index.html` locally. The build combines the page, styles and ordered JavaScript files in `src/` into one offline-capable HTML file. Edit the sources and rebuild. The test simulates all 900 seeds with a mock browser, checks victory and replay, and exercises both jail exits and audio controls.

Netlify builds from `main`, runs the tests and serves only `public/`. The headers discourage indexing. Anyone with the link can play. Best times stay in the browser.
