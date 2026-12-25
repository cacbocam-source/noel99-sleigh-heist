let seed = 100;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}

let running = false;
let won = false;
let elapsed = 0;
let penalty = 0;
let bonus = 0;
let lastTime = 0;
let tick = 0;
let currentSeedCode = "XMAS-99";
let eggBlipCooldown = 0;
let activeEggBlip = null;

const activeKeys = new Set();
const konamiSeq = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","B","A"];
let konamiBuffer = [];

const ROOMS = {
  LIVING: "LIVING ROOM",
  KITCHEN: "KITCHEN",
  YARD: "SNOWY YARD",
  ROOF: "ROOFTOP",
  PADDOCK: "REINDEER PADDOCK"
};

let state = {};

function initGame() {
  if(!running) tally(won ? "replay" : "start");
  resetControls();
  lastTime = 0;
  let sNum = Math.floor(Math.random() * 900) + 100;
  if (currentSeedCode === `XMAS-${sNum}`) sNum = sNum === 999 ? 100 : sNum + 1;
  seed = sNum;
  currentSeedCode = `XMAS-${sNum}`;
  seedVal.textContent = `SEED: ${currentSeedCode}`;

  const colors = ["RED", "GREEN", "GOLD"];
  const fuseSeq = [];
  for (let i = 0; i < 3; i++) fuseSeq.push(colors[Math.floor(rand() * colors.length)]);

  state = {
    room: ROOMS.LIVING,
    player: { x: 240, y: 178, w: 18, h: 22, dir: "down", speed: 125, turbo: false },
    hasFuse: false,
    breakerFixed: false,
    beaconLit: false,
    fuseSeq,
    fuseInput: [],
    hasDough: false,
    cookiesBaked: false,
    cookiesPlated: false,
    burntCount: 0,
    hearthWarmth: 100,
    tvClicks: 0,
    easterEggs: { konami: false, falken: false, cart: false },
    caughtCount: 0,
    guards: preparePatrols(),
    safeTime: 2.2, exposure: 0, wind: 0, footprints: [],
    cockpit: false, flight: 0, boarded: false, ready: false,
    projectiles: [],
    snowdrifts: [
      { x: 95, y: 115, dug: false, hasPart: true, hasCart: true },
      { x: 215, y: 215, dug: false, hasPart: true, hasCart: false },
      { x: 365, y: 120, dug: false, hasPart: true, hasCart: false },
      { x: 145, y: 255, dug: false, hasPart: false, hasCart: false }
    ],
    partsFound: 0,
    gremlins: [
      { x: 120, y: 185, vx: 42, frozen: 0 },
      { x: 330, y: 230, vx: -48, frozen: 0 }
    ],
    carrots: [],
    reindeer: [
      { x: 340, y: 95, phaseX: 0, phaseY: 0, hitched: false },
      { x: 290, y: 225, phaseX: 2, phaseY: 3, hitched: false },
      { x: 400, y: 195, phaseX: 4, phaseY: 5, hitched: false }
    ],
    deerHitched: 0,
    snowflakes: Array.from({ length: 84 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      s: 1 + Math.random() * 2
    })),
    bakeActive: false,
    bakePos: 0,
    bakeDir: 1,
    fuseModalActive: false
  };

  elapsed = 0;
  penalty = 0;
  bonus = 0;
  won = false;
  running = true;
  tick = 0;
  sleigh.reset();
  jail.reset();
  carol.sync();
  konamiBuffer = [];
  eggBlipCooldown = 0;
  activeEggBlip = null;
  roomLabel.textContent = state.room;
  startOverlay.classList.add("hidden");
  endOverlay.classList.add("hidden");
  bakeModal.classList.remove("active");
  fuseModal.classList.remove("active");
  updateObjHUD();
  updateHint();
  showToast("Start at the TV in the upper left. Press A or E.", 3000);
}
