function renderWinScene() {
  winCtx.fillStyle = "#090d1a";
  winCtx.fillRect(0, 0, 440, 220);

  for (let i = 0; i < 36; i++) {
    winCtx.fillStyle = (Math.floor(tick * 3 + i) % 3 === 0) ? "#facc15" : "#fff";
    winCtx.fillRect((i * 53) % 440, (i * 29) % 120, 2, 2);
  }
  winCtx.fillStyle = "#fef08a";
  winCtx.beginPath(); winCtx.arc(365, 46, 20, 0, Math.PI * 2); winCtx.fill();

  const sx = ((tick * 48) % 520) - 60;
  winCtx.fillStyle = "#dc2626"; winCtx.fillRect(sx, 48, 28, 12);
  winCtx.fillStyle = "#f7c948"; winCtx.fillRect(sx - 4, 60, 36, 4);
  winCtx.fillStyle = "#78350f"; winCtx.fillRect(sx + 38, 50, 14, 10);
  winCtx.fillStyle = "#ef4444"; winCtx.fillRect(sx + 52, 52, 4, 4);

  winCtx.fillStyle = "#e2e8f0";
  winCtx.fillRect(0, 152, 440, 68);

  winCtx.fillStyle = "#7c2d12"; winCtx.fillRect(60, 106, 86, 52);
  winCtx.fillStyle = "#991b1b";
  winCtx.beginPath(); winCtx.moveTo(50, 106); winCtx.lineTo(103, 72); winCtx.lineTo(156, 106); winCtx.closePath(); winCtx.fill();
  winCtx.fillStyle = "#facc15"; winCtx.fillRect(74, 118, 18, 18); winCtx.fillRect(114, 118, 18, 18);

  winCtx.fillStyle = "#15803d";
  winCtx.fillRect(320, 122, 42, 34);
  winCtx.fillRect(328, 102, 26, 22);
  winCtx.fillRect(336, 88, 10, 14);
  winCtx.fillStyle = "#fde047"; winCtx.fillRect(338, 82, 6, 6);
  for (let j = 0; j < 6; j++) {
    winCtx.fillStyle = (Math.floor(tick * 5 + j) % 2 === 0) ? "#ef4444" : "#38bdf8";
    winCtx.fillRect(328 + (j * 7) % 28, 112 + (j * 9) % 36, 4, 4);
  }

  winCtx.fillStyle = "#fff";
  for (let s = 0; s < 30; s++) {
    const fx = (s * 41 + tick * 12) % 440;
    const fy = (s * 23 + tick * 32) % 220;
    winCtx.fillRect(fx, fy, 2, 2);
  }

  winCtx.fillStyle = "rgba(9, 13, 26, 0.72)";
  winCtx.fillRect(20, 162, 400, 50);
  winCtx.textAlign = "center";
  winCtx.fillStyle = "#f7c948";
  winCtx.font = "bold 16px monospace";
  winCtx.fillText("MERRY CHRISTMAS YA FILTHY ANIMALS.", 220, 184);
  winCtx.fillStyle = "#4ade80";
  winCtx.font = "bold 14px monospace";
  winCtx.fillText("Love you all so much.", 220, 204);
}
