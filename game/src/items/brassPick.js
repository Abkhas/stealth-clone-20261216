// Brass pick: opens a locked prize case instantly instead of the long hold.
export const BRASS_PICK = { price: 75 };
export function useBrassPick(game) {
  const prize = game.level.prizes.find((p) => !p.taken && p.locked &&
    Math.hypot(p.x - game.player.x, p.y - game.player.y) < 44);
  if (!prize) return null;
  prize.locked = false;
  game.floaters.push({ x: prize.x, y: prize.y - 22, text: "CASE PICKED −$75", for: 1.8, kind: "tool" });
  return prize;
}
export function pickableNear(game) {
  return game.level.prizes.some((p) => !p.taken && p.locked &&
    Math.hypot(p.x - game.player.x, p.y - game.player.y) < 44);
}
