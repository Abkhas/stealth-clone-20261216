// Vision-cone rendering: raycast polygon, amber calm, red when reading you.
import { conePolygon } from "../world/raycast.js";
import { coverBlockers } from "../world/cover.js";
import { C } from "../hud/theme.js";
export function drawKeeperCone(ctx, keeper, level) {
  const pts = conePolygon(keeper.x, keeper.y, keeper.angle, keeper.coneHalf, keeper.coneRange, coverBlockers(level));
  const hot = keeper.seenNow || keeper.suspicion >= 70;
  const grad = ctx.createRadialGradient(keeper.x, keeper.y, 8, keeper.x, keeper.y, keeper.coneRange);
  grad.addColorStop(0, hot ? "rgba(255,120,90,0.42)" : "rgba(242,201,107,0.34)");
  grad.addColorStop(1, hot ? "rgba(255,90,78,0.05)" : "rgba(242,201,107,0.03)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = hot ? "rgba(255,90,78,0.45)" : "rgba(242,201,107,0.30)";
  ctx.lineWidth = 1; ctx.stroke();
}
export function drawLampPool(ctx, lamp) {
  if (!lamp.lit) return;
  const flicker = 1 + Math.sin(lamp.flicker) * 0.03;
  const grad = ctx.createRadialGradient(lamp.x, lamp.y, 4, lamp.x, lamp.y, lamp.radius * flicker);
  grad.addColorStop(0, "rgba(242,201,107,0.30)");
  grad.addColorStop(1, "rgba(242,201,107,0)");
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.arc(lamp.x, lamp.y, lamp.radius * flicker, 0, 7); ctx.fill();
}
