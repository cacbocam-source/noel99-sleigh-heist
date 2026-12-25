function getEggDefs() {
  return [
    { id: "konami", type: "CODE", room: state.room, x: state.player.x, y: state.player.y, found: state.easterEggs.konami },
    { id: "falken", type: "TV", room: ROOMS.LIVING, x: 115, y: 72, found: state.easterEggs.falken },
    { id: "cart", type: "DIG", room: ROOMS.YARD, x: 95, y: 115, found: state.easterEggs.cart }
  ];
}

function updateEasterEggBlips(dt) {
  eggBlipCooldown = Math.max(0, eggBlipCooldown - dt);
  activeEggBlip = null;

  // Show CODE blip as soon as the player begins the Konami sequence
  if (!state.easterEggs.konami && konamiBuffer.length >= 2 &&
      konamiBuffer.every((v, i) => konamiSeq[i] === v)) {
    activeEggBlip = { id: "konami", type: "CODE", dist: 0, angle: null };
    return;
  }

  const roomEggs = getEggDefs().filter(e => !e.found && e.room === state.room && e.id !== "konami");
  if (roomEggs.length === 0) return;

  let closest = null;
  let bestDist = Infinity;
  for (const egg of roomEggs) {
    const dx = egg.x - state.player.x;
    const dy = egg.y - state.player.y;
    const d = Math.hypot(dx, dy);
    if (d < bestDist) {
      bestDist = d;
      closest = { ...egg, dist: d, angle: Math.atan2(dy, dx) };
    }
  }

  if (closest) {
    activeEggBlip = closest;
    // Soft sonar ping intensifies when within 85px
    if (closest.dist <= 85 && eggBlipCooldown <= 0) {
      beep(1180, 0.035, "sine", 0.025);
      eggBlipCooldown = Math.max(0.28, closest.dist / 100);
    }
  }
}

function renderEasterEggBlips() {
  if (!activeEggBlip) return;

  // Pulsing gold ring on nearby room-anchored egg
  if (activeEggBlip.id !== "konami" && activeEggBlip.dist <= 85) {
    const pulse = 10 + Math.sin(tick * 10) * 4;
    ctx.save();
    ctx.strokeStyle = "rgba(247, 201, 72, 0.85)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(activeEggBlip.x, activeEggBlip.y, pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Bottom-right radar blip chip with directional edge arrow
  const label = `BLIP [${activeEggBlip.type}]`;
  ctx.save();
  ctx.font = "bold 11px monospace";
  const textW = ctx.measureText(label).width;
  const arrowPad = activeEggBlip.angle !== null ? 18 : 0;
  const w = textW + 14 + arrowPad;
  const x = W - w - 8;
  const y = H - 27;

  ctx.fillStyle = "rgba(11, 14, 20, 0.88)";
  ctx.fillRect(x, y, w, 18);
  ctx.strokeStyle = (Math.floor(tick * 6) % 2 === 0) ? "#f7c948" : "#38bdf8";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, w, 18);

  ctx.fillStyle = "#f7c948";
  ctx.textAlign = "left";
  ctx.fillText(label, x + 7, y + 12);

  if (activeEggBlip.angle !== null) {
    const ax = x + w - 11;
    const ay = y + 9;
    ctx.translate(ax, ay);
    ctx.rotate(activeEggBlip.angle);
    ctx.fillStyle = (activeEggBlip.dist <= 85) ? "#4ade80" : "#f7c948";
    ctx.beginPath();
    ctx.moveTo(5, 0);
    ctx.lineTo(-4, -4);
    ctx.lineTo(-2, 0);
    ctx.lineTo(-4, 4);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}


function recordKonami(token) {
  if (!running) return;
  konamiBuffer.push(token);
  while (konamiBuffer.length && !konamiBuffer.every((k,i) => konamiSeq[i] === k)) konamiBuffer.shift();
  if (konamiSeq.every((v, i) => konamiBuffer[i] === v) && state.easterEggs && !state.easterEggs.konami) {
    konamiBuffer = [];
    state.easterEggs.konami = true;
    state.player.turbo = true;
    state.player.speed = 195;
    bonus += 5;
    playFanfare();
    showToast("EASTER EGG: SANTA TURBO MODE! (-5s)");
  }
}
