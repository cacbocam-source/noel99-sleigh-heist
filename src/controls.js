const held = new Map();
const keys = {w:"ArrowUp",s:"ArrowDown",a:"ArrowLeft",d:"ArrowRight"};
const pads = [...document.querySelectorAll("[data-key]"), ...document.querySelectorAll("[data-action]")];
function syncControls() {
  activeKeys.clear();
  for (const k of held.values()) activeKeys.add(k);
  pads.forEach(b => b.classList.toggle("active",activeKeys.has(b.dataset.key || b.dataset.action)));
}
function resetControls() {
  held.clear();
  syncControls();
}
window.addEventListener("blur", resetControls);
document.addEventListener("visibilitychange", () => { resetControls(); lastTime = 0; });
function handlePress(id, key) {
  if (!running || state.fuseModalActive || held.has(id)) return;
  if(state.cockpit) {
    if(key==="A")sleigh.launch();
    if(key==="B")sleigh.exit();
    return;
  }
  if (state.jail) {
    if (key === "A") jail.wish();
    return;
  }
  if (state.bakeActive && key !== "A") return;
  held.set(id, key);
  syncControls();
  const hadTurbo = state.player.turbo;
  recordKonami(key);
  if (!hadTurbo && state.player.turbo) return;
  if (key === "A") {
    if (state.bakeActive) stopBake();
    else handleActionA();
  } else if (key === "B") handleActionB();
}
function release(id) {
  if (held.delete(id)) syncControls();
}
window.addEventListener("keydown", e => {
  if (document.getElementById("credits").open) return;
  if (e.metaKey || e.altKey || e.ctrlKey) return;
  const k = e.key;
  const activate = k === "Enter" || k === " ";
  if (intro.active) {
    if(activate && e.target.tagName==='BUTTON'){
      if(e.repeat)e.preventDefault();
      return;
    }
    if(activate && intro.music.waiting){
      e.preventDefault();
      if(!e.repeat)intro.music.unlock();
      return;
    }
    if (activate || k === "Escape") {
      e.preventDefault();
      if (!e.repeat) intro.finish();
    }
    return;
  }
  if (activate && e.target.tagName === "BUTTON") {
    if (e.repeat) e.preventDefault();
    return;
  }
  if (!running) {
    if (activate) { e.preventDefault(); if (!e.repeat) initGame(); }
    return;
  }
  if (state.cockpit && k === "Escape") { sleigh.exit(); return; }
  if (state.fuseModalActive) {
    if (e.repeat) return;
    if (k === "Escape") fuseCancelBtn.click();
    if (/^[123]$/.test(k)) document.querySelectorAll(".fuse-btn")[Number(k)-1].click();
    return;
  }
  const token = activate || k.toLowerCase() === "e" ? "A" :
    k.toLowerCase() === "f" || k === "Shift" ? "B" :
    k.startsWith("Arrow") ? k : keys[k.toLowerCase()];
  if (!token) return;
  e.preventDefault();
  if (!e.repeat) handlePress(e.code || k.toLowerCase(), token);
});
window.addEventListener("keyup", e => release(e.code || e.key.toLowerCase()));
pads.forEach(btn => {
  btn.addEventListener("pointerdown", e => {
    if (e.button > 0) return;
    e.preventDefault();
    btn.setPointerCapture?.(e.pointerId);
    handlePress("ptr"+e.pointerId, btn.dataset.key || btn.dataset.action);
  });
  for (const ev of ["pointerup","pointercancel","lostpointercapture","pointerleave"]) {
    btn.addEventListener(ev,e => release("ptr"+e.pointerId));
  }
});

playBtn.addEventListener("click", initGame);
