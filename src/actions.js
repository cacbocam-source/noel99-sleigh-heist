function handleActionA() {
  const p = state.player;
  const r = state.room;

  if (r === ROOMS.LIVING) {
    if (near(115, 72)) {
      state.tvClicks++;
      if (state.tvClicks >= 3 && !state.easterEggs.falken) {
        state.easterEggs.falken = true;
        bonus += 10;
        playFanfare();
        showToast("GREETINGS PROFESSOR FALKEN. SECRET -10s BONUS!");
      } else {
        beep(600, 0.08);
        showToast(`TV CLUE: ${state.fuseSeq.join(" → ")}`, 3200);
      }
      return;
    }
    if (near(395, 72)) {
      if (state.breakerFixed) showToast("Breaker is already ON!");
      else if (!state.hasFuse) showToast("Missing fuse! Check the Kitchen utility closet.");
      else {
        state.fuseInput = [];
        fuseProgress.textContent = "0/3";
        resetControls();
        document.getElementById("clue").textContent = state.tvClicks ? state.fuseSeq.join(" → ") : "Look at the living room TV for a clue.";
        state.fuseModalActive = true;
        fuseModal.classList.add("active");
      }
      return;
    }
    if (near(240, 72) && p.y < 100) {
      state.hearthWarmth = 100;
      beep(380, 0.1, "triangle");
      showToast("Stoked the fireplace! Hearth warmth 100%.");
      return;
    }
    if (near(240, 128)) {
      if (state.cookiesPlated) showToast("Warm cookies & milk are ready for Santa!");
      else if (!state.cookiesBaked) showToast("Bake cookies in the Kitchen first!");
      else {
        state.cookiesPlated = true;
        playFanfare();
        showToast("Cookies & milk plated on the mantel!");
        updateObjHUD();
      }
      return;
    }
    if (p.x < 46 && Math.abs(p.y - 165) < 42) {
      state.room = ROOMS.KITCHEN; p.x = 420; p.y = 165; roomLabel.textContent = state.room; beep(300, 0.06); return;
    }
    if (p.y > 268 && Math.abs(p.x - 240) < 48) {
      state.room = ROOMS.YARD; p.x = 240; p.y = 78; roomLabel.textContent = state.room; beep(300, 0.06); return;
    }
  }

  if (r === ROOMS.KITCHEN) {
    if (near(110, 82)) {
      if (!state.hasDough) { state.hasDough = true; beep(660, 0.1); showToast("Grabbed Raw Cookie Dough & Milk!"); updateObjHUD(); }
      else showToast("Already have dough & milk!");
      return;
    }
    if (near(240, 78)) {
      if (state.cookiesBaked) showToast("Cookies are already baked!");
      else if (!state.hasDough) showToast("Grab dough from the left counter first!");
      else {
        resetControls();
        state.bakeActive = true;
        state.bakePos = 0;
        state.bakeDir = 1;
        bakeModal.classList.add("active");
      }
      return;
    }
    if (near(375, 82)) {
      if (!state.hasFuse) { state.hasFuse = true; beep(720, 0.1); showToast("Grabbed the Main Fuse from the closet!"); updateObjHUD(); }
      else showToast("Closet is empty.");
      return;
    }
    if (p.x > 432 && Math.abs(p.y - 165) < 42) {
      state.room = ROOMS.LIVING; p.x = 58; p.y = 165; roomLabel.textContent = state.room; beep(300, 0.06); return;
    }
  }

  if (r === ROOMS.YARD) {
    if (atBeacon(p)) {
      if (!state.breakerFixed) showToast("No power! Fix the Living Room breaker first.");
      else if (!state.beaconLit) {
        state.beaconLit = true;
        playFanfare();
        showToast("Roof Landing Beacon LIT!");
        updateObjHUD();
      } else showToast("Beacon is shining bright!");
      return;
    }
    for (const d of state.snowdrifts) {
      if (!d.dug && near(d.x, d.y, 38)) {
        d.dug = true;
        if (d.hasCart && !state.easterEggs.cart) {
          state.easterEggs.cart = true;
          bonus += 5;

        }
        if (d.hasPart) {
          state.partsFound++;
          beep(820, 0.12);
          showToast(`Sleigh part ${state.partsFound}/3!${d.hasCart ? " Golden cartridge! (−5s)" : ""}`);
          updateObjHUD();
        } else {
          beep(260, 0.08);
          showToast("Just snow here...");
        }
        return;
      }
    }
    if (p.y <= 66 && Math.abs(p.x - 240) < 48) {
      state.room = ROOMS.LIVING; p.x = 240; p.y = 256; roomLabel.textContent = state.room; beep(300, 0.06); return;
    }
    if (p.x > 434 && Math.abs(p.y - 165) < 42) {
      state.room = ROOMS.PADDOCK; p.x = 58; p.y = 165; roomLabel.textContent = state.room; beep(300, 0.06); return;
    }
  }

  if (r === ROOMS.PADDOCK) {
    if (p.x < 46 && Math.abs(p.y - 165) < 42) {
      state.room = ROOMS.YARD; p.x = 420; p.y = 165; roomLabel.textContent = state.room; beep(300, 0.06); return;
    }
  }
}

function handleActionB() {
  const p = state.player;
  const dirs = { up: [0,-1], down: [0,1], left: [-1,0], right: [1,0] };
  const [dx, dy] = dirs[p.dir];
  if (state.room === ROOMS.YARD) {
    state.projectiles.push({ x: p.x, y: p.y, vx: dx * 260, vy: dy * 260, life: 0.9 });
    beep(520, 0.05, "triangle");
  } else if (state.room === ROOMS.PADDOCK) {
    state.carrots.push({ x: Math.max(24, Math.min(W-24, p.x + dx*28)), y: Math.max(48, Math.min(H-24, p.y + dy*28)), life: 6 });
    beep(680, 0.06, "sine");
    showToast("Tossed magic carrot!", 900);
  } else {
    beep(220, 0.05);
  }
}
