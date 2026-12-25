function update(dt) {
  tick += dt;
  if (!running) return;
  if(state.flight>0){ sleigh.advance(dt); return; }
  elapsed += dt;
  timerVal.textContent = `${Math.max(0, elapsed + penalty - bonus).toFixed(1)}s`;

  if(state.cockpit){ sleigh.draw(); return; }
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
  const deepSnow = state.room===ROOMS.YARD && state.snowdrifts.some(d=>!d.dug && near(d.x,d.y,25));
  const speed = p.speed * frostSlow * (deepSnow ? .80 : 1);
  let mx = 0, my = 0;
  if (activeKeys.has("ArrowUp")) { my -= 1; p.dir = "up"; }
  if (activeKeys.has("ArrowDown")) { my += 1; p.dir = "down"; }
  if (activeKeys.has("ArrowLeft")) { mx -= 1; p.dir = "left"; }
  if (activeKeys.has("ArrowRight")) { mx += 1; p.dir = "right"; }
  if (mx && my) { mx *= 0.707; my *= 0.707; }

  p.x = Math.max(28, Math.min(W - 28, p.x + mx * speed * dt));
  p.y = Math.max(48, Math.min(H - 28, p.y + my * speed * dt));

  if (state.room===ROOMS.ROOF) p.y=Math.max(109,p.y);
  p.moving=Boolean(mx || my);
  if(walkThrough(mx,my)) return;
  if(state.room===ROOMS.ROOF) {
    if(!near(240,166,72))state.boarded=false;
    if(!state.boarded && near(240,166,52)){ sleigh.board(); return; }
  }
  movePatrols(dt);
  if(state.jail)return;
  updateEasterEggBlips(dt);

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
      if(!target) {
        d.x+=Math.sin(tick*.85+d.phaseX)*dt*6;
        d.y+=Math.cos(tick+d.phaseY)*dt*5;
        d.x=Math.max(46,Math.min(449,d.x));
        d.y=Math.max(56,Math.min(283,d.y));
      }
      if (d.x < 140 && Math.abs(d.y - 165) < 58) {
        d.hitched = true;
        d.x=85; d.y=139+state.deerHitched*31;
        state.deerHitched++;
        beep(780, 0.14);
        showToast(`Reindeer hitched! (${state.deerHitched}/3)`);
        updateObjHUD();
      }
    });
  }

  if([ROOMS.YARD,ROOMS.PADDOCK,ROOMS.ROOF].includes(state.room))outdoorWeather(dt,p.moving);
}
