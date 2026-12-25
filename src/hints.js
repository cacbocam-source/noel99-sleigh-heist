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
  const p = state.player;
  if(state.cockpit)return state.flight ? "Santa is airborne!" : state.ready ? "A / E · Launch   B / Esc · Back" : "Finish the checklist · B / Esc to return";
  if(state.room===ROOMS.ROOF)return near(240,166,78) ? "A / E · Board sleigh   ·   ↓ Yard" : "Walk to the sleigh   ·   ↓ Yard ladder";
  if(state.exposure>0)return "Spotted! Move out of the beam!";
  if(state.ready)return state.room===ROOMS.YARD ? "↑ Climb the ladder at the top right" : state.room===ROOMS.PADDOCK ? "← Yard, then climb the roof ladder" : "Go to the yard and climb the ladder";
  if (state.bakeActive) return "A / Space · Stop in the green zone";
  if (state.fuseModalActive) return "Use 1, 2, 3 or tap a color";
  const use = "A / E · ";
  if (state.room === ROOMS.LIVING) {
    if (near(115,72)) return use+"Check TV";
    if (near(395,72)) return use+"Check breaker";
    if (near(240,72) && p.y < 100) return use+"Warm up";
    if (near(240,128)) return use+"Check cookie plate";
    if (state.hearthWarmth < 35) return "Cold? Warm up at the fire with A / E";
    return "← Kitchen   ·   ↓ Yard   ·   Dodge the beams";
  }
  if (state.room === ROOMS.KITCHEN) {

    if (near(110,82)) return use+"Check dough";
    if (near(240,78)) return use+"Use oven";
    if (near(375,82)) return use+"Check fuse closet";
    return "Dough · Oven · Fuse     |     Living room →";
  }
  if (state.room === ROOMS.YARD) {
    if (atBeacon(p)) return use+"Check beacon";
    if (state.snowdrifts.some(d=>!d.dug && near(d.x,d.y,38))) return use+"Dig here · Deep snow slows you";
    return "↑ House   ·   ↑ Roof ladder   ·   Deer →";
  }

  return "B / F · Toss carrots into the green hitch";
}
function updateHint() {
  const msg = hintText();
  if (hint.textContent !== msg) hint.textContent = msg;
}
