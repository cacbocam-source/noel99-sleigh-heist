function near(x, y, dist = 42) {
  return Math.hypot(state.player.x - x, state.player.y - y) <= dist;
}

const hint = document.getElementById("hint");
function atBeacon(p) {
  const d = state.snowdrifts[0];
  return near(82,72) && (d.dug || !near(d.x,d.y,38) ||
    Math.hypot(p.x-82,p.y-72) <= Math.hypot(p.x-d.x,p.y-d.y));
}
function hintText() {
  if (state.jail) {
    if (state.jail.unlocked) return "The candy-cane gate is opening…";
    return jail.wishes() ? "A / E · Spend a wish or wait" : "Find Easter eggs to earn more wishes";
  }
  const p = state.player, door = Math.abs(p.y-165)<42;
  if (state.bakeActive) return "A / Space · Stop in the green zone";
  if (state.fuseModalActive) return "Use 1, 2, 3 or tap a color";
  const use = "A / E · ";
  if (state.room === ROOMS.LIVING) {
    if (door && p.x < 46) return use+"Enter kitchen";
    if (p.y > 268 && Math.abs(p.x-240)<48) return use+"Go outside";
    if (near(115,72)) return use+"Check TV";
    if (near(395,72)) return use+"Check breaker";
    if (near(240,72) && p.y < 100) return use+"Warm up";
    if (near(240,128)) return use+"Check cookie plate";
    if (state.hearthWarmth < 35) return "Cold? Warm up at the fire with A / E";
    return "← Kitchen   ·   ↓ Yard   ·   Avoid the light";
  }
  if (state.room === ROOMS.KITCHEN) {
    if (door && p.x > 432) return use+"Return to living room";
    if (near(110,82)) return use+"Check dough";
    if (near(240,78)) return use+"Use oven";
    if (near(375,82)) return use+"Check fuse closet";
    return "Dough · Oven · Fuse     |     Living room →";
  }
  if (state.room === ROOMS.YARD) {
    if (door && p.x > 434) return use+"Enter paddock";
    if (p.y <= 66 && Math.abs(p.x-240)<48) return use+"Go inside";
    if (atBeacon(p)) return use+"Check beacon";
    if (state.snowdrifts.some(d=>!d.dug && near(d.x,d.y,38))) return use+"Dig here";
    return "↑ House   ·   B / F snowball   ·   Deer →";
  }
  if (door && p.x < 46) return use+"Return to yard";
  return "B / F · Toss carrots into the green hitch";
}
function updateHint() {
  const msg = hintText();
  if (hint.textContent !== msg) hint.textContent = msg;
}
