// Footer: three priced tool slots, controls strip, active tool's function.
import { C, panel, text, capsLabel, SANS } from "./theme.js";
import { LAYOUT } from "../core/layout.js";
import { playerStateWord } from "../actors/player.js";

function drawToolIcon(ctx, id, x, y) {
  ctx.save(); ctx.translate(x, y);
  if (id === "pebble") {
    ctx.fillStyle = "#cbb98a"; ctx.beginPath(); ctx.arc(0, 0, 6, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(203,185,138,.55)"; ctx.setLineDash([2, 2]);
    ctx.beginPath(); ctx.arc(0, 0, 11, 0, 7); ctx.stroke(); ctx.setLineDash([]);
  } else if (id === "veil") {
    ctx.fillStyle = "rgba(87,215,232,.75)";
    ctx.beginPath(); ctx.ellipse(0, 2, 11, 7, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "#0b2a33"; ctx.fillRect(-2.5, -10, 5, 6);
  } else {
    ctx.strokeStyle = C.brass; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(-6, 0, 5, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-1, 0); ctx.lineTo(12, 0); ctx.moveTo(8, 0); ctx.lineTo(8, 5); ctx.moveTo(12, 0); ctx.lineTo(12, 6); ctx.stroke();
  }
  ctx.restore();
}
export function drawFooter(ctx, game) {
  const { x, y, w } = LAYOUT.footer;
  game.tools.forEach((tool, i) => {
    const sx = x + i * 158;
    const active = game.activeTool === tool.id;
    panel(ctx, sx, y, 150, 44, active ? C.brass : C.panelEdge);
    text(ctx, tool.key, sx + 8, y + 13, 9, C.faint, SANS, "left", "bold");
    drawToolIcon(ctx, tool.id, sx + 26, y + 25);
    text(ctx, tool.name, sx + 46, y + 21, 13, tool.count ? C.ink : C.faint, SANS, "left", "bold");
    text(ctx, `×${tool.count}`, sx + 142, y + 21, 12, C.dim, SANS, "right", "bold");
    text(ctx, `−$${tool.price}`, sx + 46, y + 37, 10.5, "#e0a08a");
    if (active) text(ctx, "ACTIVE", sx + 142, y + 37, 8.5, C.brass, SANS, "right", "bold");
  });
  const cx = x + 478;
  panel(ctx, cx, y, 252, 44);
  capsLabel(ctx, "HANDS", cx + 8, y + 13);
  text(ctx, playerStateWord(game.player), cx + 244, y + 13, 9, C.slack, SANS, "right", "bold");
  text(ctx, "WASD walk · Shift sneak · E take/bank", cx + 8, y + 27, 10.5, C.ink);
  text(ctx, "1-3 tools · click toss · E pinch lamp", cx + 8, y + 40, 10.5, C.dim);
  const tx = x + 738;
  panel(ctx, tx, y, w - 738, 44);
  const active = game.tools.find((t) => t.id === game.activeTool);
  text(ctx, active.name, tx + 8, y + 17, 12, C.amber, SANS, "left", "bold");
  text(ctx, active.line, tx + 8, y + 34, 11, C.ink);
  // message line under the footer strip
  if (game.message) text(ctx, game.message, x + 2, y + 62, 11.5, C.dim);
  text(ctx, "P/Esc pause · R restart · L rounds", x + w - 2, y + 62, 10.5, C.faint, SANS, "right");
}
