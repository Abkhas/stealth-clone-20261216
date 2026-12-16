// Shadow zones and hide bales: where the slack water keeps you unread.
import { C, text, SANS } from "../hud/theme.js";
export function drawShadowZones(ctx, level) {
  for (const z of level.shadowZones) {
    ctx.fillStyle = "rgba(6,24,20,0.55)";
    ctx.fillRect(z.x, z.y, z.w, z.h);
    ctx.strokeStyle = "rgba(87,217,141,0.25)"; ctx.setLineDash([3, 4]);
    ctx.strokeRect(z.x + 0.5, z.y + 0.5, z.w - 1, z.h - 1);
    ctx.setLineDash([]);
  }
}
export function drawHideHint(ctx, x, y) {
  text(ctx, "hide here", x, y, 9, "rgba(87,217,141,0.8)", SANS, "center", "italic");
}
