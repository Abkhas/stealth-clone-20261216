// Legend "ON THE LOCK FLOOR": seven icon rows that teach every system.
import { C, text, capsLabel } from "./theme.js";
export const LEGEND_ROWS = [
  ["keeper", "keeper + lantern cone"],
  ["bales", "rush bales: hide here"],
  ["lamp", "lamplight: you show"],
  ["ring", "ring: how far a step carries"],
  ["pebble", "pebble: toss to lure"],
  ["brass", "brass & tide-glass: take"],
  ["bank", "bank safe · carry ×1.25/item"],
];
function drawIcon(ctx, kind, x, y) {
  ctx.save(); ctx.translate(x, y);
  if (kind === "keeper") {
    ctx.fillStyle = C.cone; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(13, -5); ctx.lineTo(13, 5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#d8c98a"; ctx.beginPath(); ctx.arc(0, 0, 3.4, 0, 7); ctx.fill();
  } else if (kind === "bales") {
    ctx.fillStyle = "#33402a"; ctx.fillRect(-7, -4, 14, 8);
    ctx.strokeStyle = "#718355"; ctx.strokeRect(-7.5, -4.5, 15, 9);
  } else if (kind === "lamp") {
    ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(0, 0, 3, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(242,201,107,.5)"; ctx.beginPath(); ctx.arc(0, 0, 7, 0, 7); ctx.stroke();
  } else if (kind === "ring") {
    ctx.strokeStyle = C.slack; ctx.setLineDash([2, 2]);
    ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = C.slack; ctx.beginPath(); ctx.arc(0, 0, 2.4, 0, 7); ctx.fill();
  } else if (kind === "pebble") {
    ctx.fillStyle = "#cbb98a";
    ctx.beginPath(); ctx.arc(0, 0, 3, 0, 7); ctx.fill();
  } else if (kind === "brass") {
    ctx.fillStyle = C.brass; ctx.fillRect(-5, -4, 10, 8);
    ctx.fillStyle = C.cyan; ctx.beginPath(); ctx.arc(6, -3, 2.4, 0, 7); ctx.fill();
  } else if (kind === "bank") {
    ctx.fillStyle = "#1d3a2a"; ctx.fillRect(-7, -4, 14, 9);
    ctx.strokeStyle = C.slack; ctx.strokeRect(-7.5, -4.5, 15, 10);
    text(ctx, "$", 0, 3.5, 8, C.slack, undefined, "center", "bold");
  }
  ctx.restore();
}
export function drawLegend(ctx, x, y, w) {
  capsLabel(ctx, "⚓ ON THE LOCK FLOOR", x + 8, y + 14);
  LEGEND_ROWS.forEach(([kind, label], i) => {
    const ry = y + 25 + i * 12.8;
    drawIcon(ctx, kind, x + 16, ry - 3.5);
    text(ctx, label, x + 30, ry, 10.5, C.ink);
  });
  return 24 + LEGEND_ROWS.length * 12.8 + 3;
}
