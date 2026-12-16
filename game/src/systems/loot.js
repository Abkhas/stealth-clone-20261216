// Loot: priced brass and charts on the floor, a named prize in a case,
// and optional tide-glass counted x/y. Everything taken goes to the carry.
export function makeLoot(x, y, value, name, kind = "brass") {
  return { x, y, value, name, kind, taken: false, holdTime: 0.55 };
}
export function makePrize(x, y, value, name) {
  return { x, y, value, name, kind: "prize", taken: false, locked: true, holdTime: 1.2 };
}
export function nearestLoot(level, player, reach = 34) {
  let best = null, bestD = reach;
  for (const item of [...level.loot, ...level.prizes]) {
    if (item.taken) continue;
    const d = Math.hypot(item.x - player.x, item.y - player.y);
    if (d < bestD) { best = item; bestD = d; }
  }
  return best;
}
export function lootCounts(level) {
  const glass = level.loot.filter((i) => i.kind === "glass");
  return {
    glassTaken: glass.filter((i) => i.taken).length,
    glassTotal: glass.length,
    brassLeft: level.loot.filter((i) => !i.taken && i.kind === "brass").length,
  };
}
export function prizeTaken(level) { return level.prizes.every((p) => p.taken); }
