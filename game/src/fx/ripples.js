// Noise rings: how far a step carries, drawn where the sound lands.
import { C } from "../hud/theme.js";
export function drawNoiseRing(ctx, game) {
  const r = game.noiseRadius;
  if (!r || r < 8) return;
  const clatter = game.footfall === "CLATTER" && !game.masking.active;
  ctx.strokeStyle = clatter ? "rgba(255,138,122,0.75)" : "rgba(87,217,141,0.55)";
  ctx.setLineDash([4, 5]); ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(game.player.x, game.player.y, r, 0, 7); ctx.stroke();
  ctx.setLineDash([]);
}
export function drawClatterRing(ctx, th) {
  const frac = 1 - th.ringFor / 1.6;
  ctx.strokeStyle = `rgba(255,196,155,${0.8 * (1 - frac)})`;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(th.x, th.y, 12 + frac * 150, 0, 7); ctx.stroke();
  ctx.fillStyle = "#cbb98a";
  ctx.beginPath(); ctx.arc(th.x, th.y, 3.4, 0, 7); ctx.fill();
}
export function drawPumpBeat(ctx, game) {
  if (!game.masking.active) return;
  ctx.strokeStyle = "rgba(87,215,232,0.35)"; ctx.lineWidth = 2;
  const r = 30 + (1 - game.masking.t / game.masking.window) * 90;
  ctx.beginPath(); ctx.arc(game.player.x, game.player.y, r, 0, 7); ctx.stroke();
}
