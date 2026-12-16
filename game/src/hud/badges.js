// Badges over the player: NEAR MISS, IN THE SLACK, CLATTER, SEEN, VEILED.
import { C, text, SANS } from "./theme.js";
export const BADGE_STYLE = {
  near: { bg: "#2a2410", edge: C.brass, fg: C.amber },
  safe: { bg: "#0d2a1a", edge: C.slack, fg: C.slack },
  seen: { bg: "#33110e", edge: C.seen, fg: "#ffb3ab" },
  noise: { bg: "#2a1a10", edge: "#e07a4e", fg: "#ffc49b" },
};
export function drawBadge(ctx, x, y, label, kind) {
  const s = BADGE_STYLE[kind] || BADGE_STYLE.safe;
  ctx.font = `bold 10px ${SANS}`;
  const w = ctx.measureText(label).width + 14;
  ctx.fillStyle = s.bg; ctx.fillRect(x - w / 2, y - 11, w, 16);
  ctx.strokeStyle = s.edge; ctx.lineWidth = 1; ctx.strokeRect(x - w / 2 + 0.5, y - 10.5, w - 1, 15);
  text(ctx, label, x, y + 1, 10, s.fg, SANS, "center", "bold");
  return w;
}
export function playerBadges(game) {
  const list = [];
  if (game.badge && game.badge.for > 0) list.push({ label: game.badge.text, kind: game.badge.kind });
  if (game.player.hidden && game.stateWord !== "SEEN!") list.push({ label: "IN THE SLACK", kind: "safe" });
  if (game.footfall === "CLATTER" && !game.masking.active) list.push({ label: "CLATTER", kind: "noise" });
  if (game.masking.active && game.player.moving) list.push({ label: "MASKED", kind: "safe" });
  return list.slice(0, 3);
}
