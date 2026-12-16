// Floating labels: +$45 brass, BANKED $180 safe, CLATTER · 2 drawn.
import { C, text, SANS } from "../hud/theme.js";
const KIND_COLOR = { loot: C.amber, bank: C.slack, noise: "#ffc49b", tool: C.cyan, loss: "#ffb3ab" };
export function tickFloaters(game, dt) {
  for (const f of game.floaters) { f.for -= dt; f.y -= 14 * dt; }
  game.floaters = game.floaters.filter((f) => f.for > 0);
}
export function drawFloaters(ctx, game) {
  for (const f of game.floaters) {
    ctx.globalAlpha = Math.min(1, f.for);
    text(ctx, f.text, f.x, f.y, 11.5, KIND_COLOR[f.kind] || C.ink, SANS, "center", "bold");
  }
  ctx.globalAlpha = 1;
}
export function addFloater(game, x, y, label, kind = "loot") {
  game.floaters.push({ x, y, text: label, for: 1.8, kind });
}
