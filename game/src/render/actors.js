// Actor rendering: patrol dotted routes, numbered waypoints, keeper bodies
// with % labels and speech bubbles, the green-ringed player, lamp-tender.
import { C, text, SANS } from "../hud/theme.js";
import { keeperLabel } from "../actors/keeper.js";
import { suspicionColor } from "../hud/meters.js";
import { drawBadge, playerBadges } from "../hud/badges.js";

export function drawPatrolRoute(ctx, keeper) {
  const pts = keeper.patrol.points;
  ctx.strokeStyle = "rgba(216,201,138,0.42)"; ctx.setLineDash([2, 5]); ctx.lineWidth = 1.3;
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath(); ctx.stroke(); ctx.setLineDash([]);
  pts.forEach(([x, y], i) => {
    ctx.fillStyle = "#0b1c22"; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(224,170,78,0.65)"; ctx.lineWidth = 1; ctx.stroke();
    text(ctx, String(i + 1), x, y + 3.4, 8.5, "#d8c98a", SANS, "center", "bold");
  });
}
export function drawSpeech(ctx, keeper) {
  if (!keeper.speech || keeper.speechFor <= 0) return;
  ctx.font = `italic 10.5px ${SANS}`;
  const w = ctx.measureText(keeper.speech).width + 16;
  const x = Math.max(w / 2 + 4, Math.min(788 - w / 2 - 4, keeper.x));
  const y = keeper.y - 40;
  ctx.fillStyle = "rgba(240,234,214,0.96)";
  ctx.beginPath(); ctx.roundRect(x - w / 2, y - 12, w, 19, 6); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(keeper.x - 5, y + 7); ctx.lineTo(keeper.x + 5, y + 7); ctx.lineTo(keeper.x, y + 14);
  ctx.closePath(); ctx.fill();
  text(ctx, keeper.speech, x, y + 1.5, 10.5, "#24313a", SANS, "center", "italic");
}
export function drawKeeper(ctx, keeper) {
  // body
  ctx.fillStyle = "rgba(0,0,0,0.4)";
  ctx.beginPath(); ctx.ellipse(keeper.x + 2, keeper.y + 9, 11, 4.5, 0, 0, 7); ctx.fill();
  const body = keeper.state === "SEEN" ? "#7a2a22" : keeper.suspicion >= 35 ? "#5c4a26" : "#2e4a52";
  ctx.fillStyle = body; ctx.beginPath(); ctx.arc(keeper.x, keeper.y, 11, 0, 7); ctx.fill();
  ctx.strokeStyle = suspicionColor(keeper.suspicion); ctx.lineWidth = 2; ctx.stroke();
  // hat brim + lantern hand toward facing
  ctx.fillStyle = "#16262c"; ctx.beginPath(); ctx.arc(keeper.x, keeper.y, 6.4, 0, 7); ctx.fill();
  const lx = keeper.x + Math.cos(keeper.angle) * 15, ly = keeper.y + Math.sin(keeper.angle) * 15;
  ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(lx, ly, 4.2, 0, 7); ctx.fill();
  ctx.strokeStyle = "#7a5c28"; ctx.lineWidth = 1.2; ctx.stroke();
  // label: ? 45% NAME
  const label = keeperLabel(keeper);
  ctx.font = `bold 10px ${SANS}`;
  const w = ctx.measureText(label).width + 12;
  const ly2 = keeper.y - 22;
  ctx.fillStyle = "rgba(7,19,24,0.88)"; ctx.fillRect(keeper.x - w / 2, ly2 - 10, w, 15);
  ctx.strokeStyle = suspicionColor(keeper.suspicion); ctx.lineWidth = 1;
  ctx.strokeRect(keeper.x - w / 2 + 0.5, ly2 - 9.5, w - 1, 14);
  text(ctx, label, keeper.x, ly2 + 1, 10, keeper.suspicion >= 18 ? C.ink : C.dim, SANS, "center", "bold");
  drawSpeech(ctx, keeper);
}
export function drawTender(ctx, tender) {
  if (!tender) return;
  ctx.fillStyle = "#3d5a4a"; ctx.beginPath(); ctx.arc(tender.x, tender.y, 9, 0, 7); ctx.fill();
  ctx.strokeStyle = "#8ab89a"; ctx.lineWidth = 1.6; ctx.stroke();
  const lx = tender.x + Math.cos(tender.angle) * 12, ly = tender.y + Math.sin(tender.angle) * 12;
  ctx.fillStyle = "#ffe9a8"; ctx.beginPath(); ctx.arc(lx, ly, 3.4, 0, 7); ctx.fill();
  text(ctx, "TENDER", tender.x, tender.y - 15, 8.5, "#8ab89a", SANS, "center", "bold");
}
export function drawPlayer(ctx, game) {
  const p = game.player;
  if (p.veilFor > 0) {
    ctx.fillStyle = "rgba(87,215,232,0.22)";
    ctx.beginPath(); ctx.ellipse(p.x, p.y, 30, 20, 0, 0, 7); ctx.fill();
  }
  ctx.strokeStyle = C.slack; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(p.x, p.y, 14.5, 0, 7); ctx.stroke();
  ctx.fillStyle = "#123528"; ctx.beginPath(); ctx.arc(p.x, p.y, 11, 0, 7); ctx.fill();
  ctx.strokeStyle = "#2e7a52"; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = "#0d2a1a"; ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, 7); ctx.fill();
  // facing tick + carry pips (each pip = +4% alarm, drawn on the body)
  ctx.strokeStyle = C.slack; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(p.x + Math.cos(p.angle) * 8, p.y + Math.sin(p.angle) * 8);
  ctx.lineTo(p.x + Math.cos(p.angle) * 15, p.y + Math.sin(p.angle) * 15);
  ctx.stroke();
  for (let i = 0; i < game.carry.count; i++) {
    const a = -Math.PI / 2 + i * 0.55;
    ctx.fillStyle = C.amber;
    ctx.beginPath(); ctx.arc(p.x + Math.cos(a) * 19, p.y + Math.sin(a) * 19, 3.2, 0, 7); ctx.fill();
  }
  // stacked badges above
  const badges = playerBadges(game);
  badges.forEach((b, i) => drawBadge(ctx, p.x, p.y - 30 - i * 19, b.label, b.kind));
}
