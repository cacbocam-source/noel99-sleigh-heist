const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const winCanvas = document.getElementById("win-canvas");
const winCtx = winCanvas.getContext("2d");

const startOverlay = document.getElementById("start-overlay");
const endOverlay = document.getElementById("end-overlay");
const playBtn = document.getElementById("play-btn");
const replayBtn = document.getElementById("replay-btn");
const muteBtn = document.getElementById("mute-btn");
const roomLabel = document.getElementById("room-label");
const timerVal = document.getElementById("timer-val");
const seedVal = document.getElementById("seed-val");
const toastEl = document.getElementById("toast");

const objFuseEl = document.getElementById("obj-fuse");
const objCookiesEl = document.getElementById("obj-cookies");
const objPartsEl = document.getElementById("obj-parts");
const objDeerEl = document.getElementById("obj-deer");

const bakeModal = document.getElementById("bake-modal");
const bakeCursor = document.getElementById("bake-cursor");
const bakeStopBtn = document.getElementById("bake-stop-btn");

const fuseModal = document.getElementById("fuse-modal");
const fuseProgress = document.getElementById("fuse-progress");
const fuseCancelBtn = document.getElementById("fuse-cancel-btn");

const W = 480, H = 320;

const deck = document.getElementById("control-deck");
["contextmenu", "selectstart", "dragstart"].forEach(evt => {
  deck.addEventListener(evt, e => e.preventDefault(), { passive: false });
});
