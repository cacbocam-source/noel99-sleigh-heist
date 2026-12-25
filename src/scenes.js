function drawPlayer(x, y, brush = ctx) {
  brush.fillStyle = "rgba(0,0,0,0.35)";
  brush.fillRect(x - 8, y + 8, 16, 5);
  brush.fillStyle = state.player.turbo ? "#f7c948" : "#dc2626";
  brush.fillRect(x - 7, y - 4, 14, 14);
  brush.fillStyle = "#fde68a";
  brush.fillRect(x - 5, y - 13, 10, 9);
  brush.fillStyle = "#dc2626";
  brush.fillRect(x - 6, y - 18, 12, 5);
  brush.fillStyle = "#fff";
  brush.fillRect(x - 6, y - 14, 12, 2);
  brush.fillRect(x + 4, y - 20, 4, 4);
  brush.fillRect(x - 7, y + 6, 14, 2);
  brush.fillStyle = "#251923";
  brush.fillRect(x - 3, y - 10, 2, 2);
  brush.fillRect(x + 2, y - 10, 2, 2);
  brush.fillRect(x - 7, y + 2, 14, 3);
  brush.fillRect(x - 7, y + 10, 5, 3);
  brush.fillRect(x + 2, y + 10, 5, 3);
  brush.fillStyle = "#ffda5f"; brush.fillRect(x - 2, y + 2, 4, 3);
}

function drawArrow(x, y, label) {
  const bob = Math.sin(tick * 6) * 3;
  ctx.fillStyle = "#f7c948";
  ctx.fillRect(x - 4, y - 12 + bob, 8, 6);
  ctx.fillRect(x - 2, y - 6 + bob, 4, 4);
  if (label) {
    ctx.fillStyle = "#fff";
    ctx.font = "bold 11px monospace";
    ctx.textAlign = "center";
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#101a30";
    ctx.strokeText(label, x, y - 16 + bob);
    ctx.fillText(label, x, y - 16 + bob);
  }
}

function render() {
  ctx.clearRect(0, 0, W, H);
  const r = state.room;

  if (r === ROOMS.LIVING) {
    ctx.fillStyle = "#3b2314"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#5c3822"; ctx.fillRect(16, 36, W - 32, H - 52);
    ctx.fillStyle = "#7f1d1d"; ctx.fillRect(130, 110, 220, 110);
    ctx.strokeStyle = "#f7c948"; ctx.lineWidth = 2; ctx.strokeRect(134, 114, 212, 102);

    ctx.fillStyle = "#1e293b"; ctx.fillRect(88, 38, 54, 30);
    ctx.fillStyle = (Math.floor(tick * 4) % 2 === 0) ? "#0ea5e9" : "#38bdf8";
    ctx.fillRect(94, 43, 42, 20);
    drawArrow(115, 36, "TV");

    ctx.fillStyle = "#475569"; ctx.fillRect(204, 36, 72, 34);
    ctx.fillStyle = Math.floor(tick * 8) % 2 === 0 ? "#f97316" : "#facc15";
    ctx.fillRect(222, 48, 36, 20);

    ctx.fillStyle = "#78350f"; ctx.fillRect(206, 118, 68, 20);
    if (state.cookiesPlated) {
      ctx.fillStyle = "#fff"; ctx.fillRect(228, 122, 14, 10);
      ctx.fillStyle = "#d97706"; ctx.fillRect(231, 124, 8, 6);
    } else if (state.cookiesBaked) drawArrow(240, 115, "PLATE");

    ctx.fillStyle = "#14532d";
    ctx.fillRect(53, 68, 9, 17);
    ctx.fillStyle = "#166534";
    ctx.fillRect(38, 62, 38, 13);
    ctx.fillRect(42, 46, 30, 32);
    ctx.fillRect(48, 30, 18, 18);
    if (state.breakerFixed) {
      ctx.fillStyle = Math.floor(tick * 5) % 2 === 0 ? "#f7c948" : "#ef4444";
      ctx.fillRect(50, 52, 4, 4); ctx.fillRect(62, 60, 4, 4);
      ctx.fillStyle = "#fde047"; ctx.fillRect(54, 24, 6, 6);
    }

    ctx.fillStyle = "#64748b"; ctx.fillRect(382, 38, 28, 32);
    ctx.fillStyle = state.breakerFixed ? "#22c55e" : "#ef4444";
    ctx.fillRect(392, 48, 8, 8);
    if (!state.breakerFixed && state.hasFuse) drawArrow(396, 36, "FIX");

    const pt = state.patrol;
    ctx.fillStyle = pt.cooldown > 0 ? "rgba(113,225,199,0.14)" : "rgba(254, 240, 138, 0.28)";
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineTo(pt.x + pt.dir * 88, pt.y - 30);
    ctx.lineTo(pt.x + pt.dir * 88, pt.y + 30);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#334155"; ctx.fillRect(pt.x - 8, pt.y - 10, 16, 20);

    ctx.fillStyle = "#92400e"; ctx.fillRect(0, 140, 22, 50);
    ctx.fillStyle = "#0ea5e9"; ctx.fillRect(212, H - 18, 56, 18);
    ctx.fillStyle = "#fff"; ctx.font = "bold 11px monospace"; ctx.textAlign = "center";
    ctx.fillText("KITCHEN", 34, 136); ctx.fillText("YARD ↓", 240, H - 24);
  }

  if (r === ROOMS.KITCHEN) {
    ctx.fillStyle = "#1e293b"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#e2e8f0"; ctx.fillRect(16, 36, W - 32, H - 52);
    ctx.fillStyle = "#64748b"; ctx.fillRect(72, 42, 76, 34);
    if (!state.hasDough) drawArrow(110, 38, "DOUGH");
    ctx.fillStyle = "#334155"; ctx.fillRect(204, 42, 72, 36);
    ctx.fillStyle = "#f97316"; ctx.fillRect(218, 52, 44, 18);
    if (state.hasDough && !state.cookiesBaked) drawArrow(240, 38, "BAKE");
    ctx.fillStyle = "#78350f"; ctx.fillRect(346, 38, 58, 40);
    if (!state.hasFuse) drawArrow(375, 34, "FUSE");
    ctx.fillStyle = "#92400e"; ctx.fillRect(W - 22, 140, 22, 50);
    ctx.fillStyle = "#0f172a"; ctx.font = "bold 11px monospace"; ctx.textAlign = "center";
    ctx.fillText("LIVING →", W - 44, 136);
  }

  if (r === ROOMS.YARD) {
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(12, 36, W - 24, H - 48);
    ctx.fillStyle = "#475569"; ctx.fillRect(60, 44, 44, 30);
    ctx.fillStyle = state.beaconLit ? "#facc15" : "#ef4444";
    ctx.fillRect(74, 48, 16, 16);
    if (state.breakerFixed && !state.beaconLit) drawArrow(82, 40, "BEACON");

    state.snowdrifts.forEach(d => {
      ctx.fillStyle = d.dug ? "#94a3b8" : "#fff";
      ctx.beginPath(); ctx.ellipse(d.x, d.y, 24, 14, 0, 0, Math.PI * 2); ctx.fill();
      if (!d.dug) drawArrow(d.x, d.y - 10, "DIG");
    });

    state.gremlins.forEach(g => {
      ctx.fillStyle = g.frozen > 0 ? "#38bdf8" : "#16a34a";
      ctx.fillRect(g.x - 9, g.y - 12, 18, 20);
      ctx.fillStyle = "#ef4444"; ctx.fillRect(g.x - 4, g.y - 8, 3, 3); ctx.fillRect(g.x + 2, g.y - 8, 3, 3);
    });

    ctx.fillStyle = "#fff";
    state.projectiles.forEach(pr => ctx.fillRect(pr.x - 4, pr.y - 4, 8, 8));

    ctx.fillStyle = "#92400e"; ctx.fillRect(212, 0, 56, 22);
    ctx.fillStyle = "#0ea5e9"; ctx.fillRect(W - 22, 140, 22, 50);
    ctx.fillStyle = "#0f172a"; ctx.font = "bold 11px monospace"; ctx.textAlign = "center";
    ctx.fillStyle = "#fff"; ctx.fillText("↑ HOUSE", 240, 32); ctx.fillStyle = "#0f172a"; ctx.fillText("DEER →", W - 46, 136);
  }

  if (r === ROOMS.PADDOCK) {
    ctx.fillStyle = "#1e293b"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(12, 36, W - 24, H - 48);
    ctx.fillStyle = "rgba(56, 193, 114, 0.35)";
    ctx.fillRect(28, 108, 110, 114);
    ctx.strokeStyle = "#16a34a"; ctx.lineWidth = 2; ctx.strokeRect(28, 108, 110, 114);
    ctx.fillStyle = "#14532d"; ctx.font = "bold 10px monospace"; ctx.textAlign = "center";
    ctx.fillText("SLEIGH HITCH", 83, 122);

    state.carrots.forEach(c => {
      ctx.fillStyle = "#f97316"; ctx.fillRect(c.x - 5, c.y - 3, 10, 6);
      ctx.fillStyle = "#16a34a"; ctx.fillRect(c.x + 4, c.y - 5, 4, 4);
    });

    state.reindeer.forEach(d => {
      ctx.fillStyle = d.hitched ? "#d97706" : "#78350f";
      ctx.fillRect(d.x - 10, d.y - 8, 20, 14);
      ctx.fillRect(d.x - 11, d.y - 13, 9, 10);
      ctx.fillRect(d.x - 14, d.y - 9, 4, 5);
      ctx.fillRect(d.x - 7, d.y + 5, 3, 5);
      ctx.fillRect(d.x + 6, d.y + 5, 3, 5);
      ctx.fillStyle = "#452313";
      ctx.fillRect(d.x - 6, d.y - 18, 2, 6);
      ctx.fillRect(d.x - 4, d.y - 16, 4, 2);
      ctx.fillRect(d.x - 1, d.y - 19, 2, 5);
      ctx.fillRect(d.x - 9, d.y - 11, 2, 2);
      ctx.fillStyle = "#ef4444"; ctx.fillRect(d.x - 16, d.y - 9, 4, 4);
      ctx.fillStyle = "#ffd454"; ctx.fillRect(d.x - 9, d.y - 5, 7, 2);
    });

    ctx.fillStyle = "#92400e"; ctx.fillRect(0, 140, 22, 50);
    ctx.fillStyle = "#0f172a"; ctx.fillText("← YARD", 40, 136);
  }

  drawPlayer(state.player.x, state.player.y);
  renderEasterEggBlips();

  if (r === ROOMS.YARD || r === ROOMS.PADDOCK) {
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    state.snowflakes.forEach(f => ctx.fillRect(f.x, f.y, f.s, f.s));
  }
}
