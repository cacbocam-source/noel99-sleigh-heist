function loop(now) {
  if (!lastTime) lastTime = now;
  const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
  lastTime = now;
  if (document.hidden) { lastTime = 0; requestAnimationFrame(loop); return; }
  if (intro.active) intro.frame(now);
  else if (won) {
    tick += dt;
    renderWinScene();
  } else if (running) {
    update(dt);
    if(!won)updateHint();
    if (state.jail) jail.draw();
    else if(!state.cockpit && !won) render();
  }
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
