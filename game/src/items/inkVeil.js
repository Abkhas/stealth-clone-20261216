// Ink veil: a thrown vial of cuttle ink; cones read you at a crawl inside it.
export const INK_VEIL = { seconds: 6, price: 150 };
export function useInkVeil(game) {
  game.player.veilFor = INK_VEIL.seconds;
  game.badge = { text: "VEILED", kind: "safe", for: 1.8 };
  game.floaters.push({ x: game.player.x, y: game.player.y - 26, text: "INK VEIL −$150", for: 1.6, kind: "tool" });
}
export function tickVeil(game, dt) {
  if (game.player.veilFor > 0) game.player.veilFor = Math.max(0, game.player.veilFor - dt);
}
