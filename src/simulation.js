function update(dt) {
  tick += dt;
  if (!running) return;
  elapsed += dt;
  timerVal.textContent = `${Math.max(0, elapsed + penalty - bonus).toFixed(1)}s`;

  if (state.jail) { jail.update(dt); return; }
  if (state.bakeActive) {
    state.bakePos += state.bakeDir * dt * 115;
    if (state.bakePos >= 100) { state.bakePos = 100; state.bakeDir = -1; }
    if (state.bakePos <= 0) { state.bakePos = 0; state.bakeDir = 1; }
    bakeCursor.style.left = `calc(${state.bakePos}% - 3px)`;
    return;
  }
  if (state.fuseModalActive) return;

  state.hearthWarmth = Math.max(20, state.hearthWarmth - dt * 1.4);
  const frostSlow = (state.room === ROOMS.LIVING && state.hearthWarmth < 35) ? 0.65 : 1;

  const p = state.player;
  let mx = 0, my = 0;
  if (activeKeys.has("ArrowUp")) { my -= 1; p.dir = "up"; }
  if (activeKeys.has("ArrowDown")) { my += 1; p.dir = "down"; }
  if (activeKeys.has("ArrowLeft")) { mx -= 1; p.dir = "left"; }
  if (activeKeys.has("ArrowRight")) { mx += 1; p.dir = "right"; }
  if (mx && my) { mx *= 0.707; my *= 0.707; }

  p.x = Math.max(28, Math.min(W - 28, p.x + mx * p.speed * frostSlow * dt));
  p.y = Math.max(48, Math.min(H - 28, p.y + my * p.speed * frostSlow * dt));

  updateEasterEggBlips(dt);

  if (state.room === ROOMS.LIVING) {
    const pt = state.patrol;
    pt.x += pt.dir * 62 * dt;
    if (pt.x >= 365) pt.dir = -1; else if (pt.x <= 95) pt.dir = 1;
    if (pt.cooldown > 0) pt.cooldown -= dt;
    const ahead = (p.x - pt.x) * pt.dir;
    const inCone = pt.cooldown <= 0 && ahead > 0 && ahead < 88 &&
      Math.abs(p.y - pt.y) < ahead * 30 / 88;
    if (inCone) { jail.capture(); return; }
  }

  if (state.room === ROOMS.YARD) {
    state.projectiles.forEach(pr => { pr.x += pr.vx * dt; pr.y += pr.vy * dt; pr.life -= dt; });
    state.projectiles = state.projectiles.filter(pr => pr.life > 0);
    state.gremlins.forEach(g => {
      if (g.frozen > 0) g.frozen -= dt;
      else {
        g.x += g.vx * dt;
        if (g.x < 60) g.vx = Math.abs(g.vx); else if (g.x > 410) g.vx = -Math.abs(g.vx);
      }
      state.projectiles.forEach(pr => {
        if (Math.hypot(pr.x - g.x, pr.y - g.y) < 18) {
          g.frozen = 4;
          pr.life = 0;
          beep(900, 0.08);
          showToast("Froze a Snow-Gremlin!", 900);
        }
      });
    });
  }

  if (state.room === ROOMS.PADDOCK) {
    state.carrots.forEach(c => c.life -= dt);
    state.carrots = state.carrots.filter(c => c.life > 0);
    state.reindeer.forEach(d => {
      if (d.hitched) return;
      let target = null;
      for (const c of state.carrots) {
        if (!target || Math.hypot(c.x - d.x, c.y - d.y) < Math.hypot(target.x - d.x, target.y - d.y)) target = c;
      }
      if (target) {
        const ang = Math.atan2(target.y - d.y, target.x - d.x);
        d.x += Math.cos(ang) * 78 * dt;
        d.y += Math.sin(ang) * 78 * dt;
        if (Math.hypot(target.x - d.x, target.y - d.y) < 12) target.life = 0;
      }
      if (d.x < 140 && Math.abs(d.y - 165) < 58) {
        d.hitched = true;
        state.deerHitched++;
        beep(780, 0.14);
        showToast(`Reindeer hitched! (${state.deerHitched}/3)`);
        updateObjHUD();
      }
    });
  }

  state.snowflakes.forEach(f => {
    f.y += f.s * 22 * dt;
    f.x += Math.sin(tick + f.y * 0.02) * 8 * dt;
    if (f.y > H) { f.y = -4; f.x = Math.random() * W; }
  });
}
