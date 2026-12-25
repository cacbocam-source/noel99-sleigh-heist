replayBtn.addEventListener("click", initGame);
bakeStopBtn.addEventListener("click", stopBake);
fuseCancelBtn.addEventListener("click", () => {
  state.fuseModalActive = false;
  fuseModal.classList.remove("active");
});

document.querySelectorAll(".fuse-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (!state.fuseModalActive) return;
    const color = btn.dataset.color;
    state.fuseInput.push(color);
    const idx = state.fuseInput.length - 1;
    if (state.fuseSeq[idx] !== color) {
      beep(180, 0.2, "sawtooth");
      state.fuseInput = [];
      fuseProgress.textContent = "Try again · 0/3";
    } else {
      beep(520 + idx * 120, 0.1, "square");
      fuseProgress.textContent = `${state.fuseInput.length}/3`;
      if (state.fuseInput.length === 3) {
        state.breakerFixed = true;
        state.fuseModalActive = false;
        fuseModal.classList.remove("active");
        playFanfare();
        showToast("Breaker restored! Tree lit! Now light the Yard Beacon.");
        updateObjHUD();
      }
    }
  });
});

function stopBake() {
  if (!state.bakeActive) return;
  state.bakeActive = false;
  bakeModal.classList.remove("active");
  if (state.bakePos >= 55 && state.bakePos <= 79) {
    state.cookiesBaked = true;
    playFanfare();
    showToast("Perfect cookies! Plate them on the Living Room mantel.");
    updateObjHUD();
  } else {
    state.burntCount++;
    penalty += 5;
    beep(150, 0.25, "sawtooth");
    showToast("Burnt the batch! (+5s) Try again.");
  }
}
