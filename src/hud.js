let toastTimer = null;
function showToast(msg, dur = 2200) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), dur);
}


function updateObjHUD() {
  const fDone = state.breakerFixed && state.beaconLit;
  objFuseEl.textContent = fDone ? "[✓] BREAKER & BEACON" : state.breakerFixed ? "[ ] LIGHT YARD BEACON" : state.hasFuse ? "[ ] FIX LIVING BREAKER" : "[ ] GRAB KITCHEN FUSE";
  objFuseEl.classList.toggle("done", fDone);

  objCookiesEl.textContent = state.cookiesPlated ? "[✓] COOKIES PLATED" : state.cookiesBaked ? "[ ] PLATE ON MANTEL" : state.hasDough ? "[ ] BAKE AT OVEN" : "[ ] GRAB KITCHEN DOUGH";
  objCookiesEl.classList.toggle("done", state.cookiesPlated);

  objPartsEl.textContent = `${state.partsFound >= 3 ? "[✓]" : "[ ]"} SLEIGH PARTS (${state.partsFound}/3)`;
  objPartsEl.classList.toggle("done", state.partsFound >= 3);

  objDeerEl.textContent = `${state.deerHitched >= 3 ? "[✓]" : "[ ]"} HERD REINDEER (${state.deerHitched}/3)`;
  objDeerEl.classList.toggle("done", state.deerHitched >= 3);

  if (fDone && state.cookiesPlated && state.partsFound >= 3 && state.deerHitched >= 3 && !won) {
    if(!state.ready) showToast("All set! Climb the ladder at the top right of the yard.",3800);
    state.ready = true;
    objPartsEl.textContent = "[★] YARD → ROOF ↑";
    objPartsEl.classList.remove("done");
  }
}

function triggerWin() {
  if(!running || won)return;
  tally("complete");
  resetControls();
  won = true;
  running = false;
  carol.stop();
  playFanfare();
  const finalTime = Math.max(0, elapsed + penalty - bonus);
  const eggsCount = Object.values(state.easterEggs).filter(Boolean).length;
  let rank = "S-RANK: SAVED CHRISTMAS";
  if (finalTime > 95 || state.caughtCount >= 3) rank = "C-RANK: COAL IN STOCKING";
  else if (finalTime > 65 || state.burntCount >= 1) rank = "B-RANK: WARMED THE EGGNOG";
  else if (finalTime > 45) rank = "A-RANK: SANTA'S MVP";

  try {
    const prevBest = parseFloat(localStorage.getItem("noel99_best_time") || "9999");
    if (finalTime < prevBest) localStorage.setItem("noel99_best_time", finalTime.toFixed(1));
  } catch (_) {}

  document.getElementById("win-stats").innerHTML =
    `<strong style="color:#f7c948;">${rank}</strong><br>` +
    `Seed: <strong>${currentSeedCode}</strong> • Final Time: <strong>${finalTime.toFixed(1)}s</strong><br>` +
    `Jail: ${state.caughtCount}x • Wishes used: ${state.wishesUsed} • Burnt: ${state.burntCount} • Eggs: <strong>${eggsCount}/3</strong>`;

  endOverlay.classList.remove("hidden");
}
