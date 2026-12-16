// Right rail, in order: state + cause, BANK vs CARRY, lamplight, footfall,
// tide-glass/bells, keeper roster %, legend, on-site timers, rounds checklist.
import { C, panel, text, capsLabel, SERIF, SANS } from "./theme.js";
import { LAYOUT } from "../core/layout.js";
import { drawBar, suspicionColor } from "./meters.js";
import { rosterRows } from "../actors/roster.js";
import { drawLegend } from "./legend.js";
import { drawRoundsChecklist } from "./roundsChecklist.js";
import { siteTimerRows } from "../systems/timers.js";
import { lootCounts } from "../systems/loot.js";
import { lightLabel } from "../world/lightMap.js";
import { carryMultiplier, carryPayout, carryAlarmFloor, bankCarryRiskLine } from "../systems/bankCarry.js";
import { money } from "../core/math2.js";

function stateColor(word) {
  if (word.startsWith("SEEN")) return C.seen;
  if (word.startsWith("HUNTING")) return C.amber;
  if (word.startsWith("SEARCHING")) return "#d8c98a";
  return C.slack;
}
export function drawRail(ctx, game) {
  const { x, y, w } = LAYOUT.rail;
  let cy = y;
  // 1 — big state + cause
  panel(ctx, x, cy, w, 50, game.stateWord.startsWith("SEEN") ? C.seen : C.panelEdge);
  capsLabel(ctx, game.badge && game.badge.for > 0 ? `${game.badge.text} · ${game.worstKeeper?.name || ""}` : "THE KEEPERS", x + 8, cy + 14);
  const sc = stateColor(game.stateWord);
  ctx.strokeStyle = sc; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x + 18, cy + 33, 9, 0, 7); ctx.stroke();
  text(ctx, game.stateWord.startsWith("SEEN") ? "!" : game.stateWord === "UNHEARD" ? "◉" : "?", x + 18, cy + 38, 13, sc, SANS, "center", "bold");
  text(ctx, game.stateWord, x + 34, cy + 39, 19, sc, SERIF, "left", "bold");
  text(ctx, game.stateCause, x + 8, cy + 46, 9.8, C.dim);
  cy += 54;
  // 2 — BANK vs CARRY panel (the leap, priced and loss-labelled)
  panel(ctx, x, cy, w, 44, "#3a5a3a");
  capsLabel(ctx, "⚖ BANK vs CARRY", x + 8, cy + 13, C.slack);
  const c = game.carry;
  text(ctx, `BANK ${money(game.banked)}`, x + 8, cy + 27, 13, C.slack, SANS, "left", "bold");
  text(ctx, "safe", x + 8, cy + 40, 9.5, C.faint);
  if (c.count > 0) {
    text(ctx, `CARRY ${money(c.value)} ×${carryMultiplier(c).toFixed(2)}`, x + w - 8, cy + 27, 13, C.amber, SANS, "right", "bold");
    text(ctx, `= ${money(carryPayout(c))} · alarm +${carryAlarmFloor(c)}%`, x + w - 8, cy + 40, 9.5, "#e0a08a", SANS, "right");
  } else {
    text(ctx, "CARRY $0", x + w - 8, cy + 27, 13, C.dim, SANS, "right", "bold");
    text(ctx, "×1.25/item · +4% alarm", x + w - 8, cy + 40, 9.5, C.faint, SANS, "right");
  }
  cy += 48;
  // 3 — lamplight / footfall / tide-glass + bells
  panel(ctx, x, cy, w, 48);
  const counts = lootCounts(game.level);
  const rows = [
    ["LAMPLIGHT", lightLabel(game.player.light, game.player.hidden), game.player.hidden ? C.slack : C.amber],
    ["FOOTFALL", game.masking.active && game.player.moving ? "MASKED" : game.footfall,
      game.footfall === "CLATTER" && !game.masking.active ? "#ff8a7a" : C.slack],
    [`TIDE-GLASS ${counts.glassTaken}/${counts.glassTotal}`, `BELLS ${game.bells}`, C.cyan],
  ];
  rows.forEach(([label, value, color], i) => {
    const ry = cy + 15 + i * 15;
    capsLabel(ctx, label, x + 8, ry);
    text(ctx, value, x + w - 8, ry, 10.5, color, SANS, "right", "bold");
    if (i < 2) drawBar(ctx, x + 8, ry + 3, w - 16, i === 0 ? game.player.light : Math.min(1, game.noiseRadius / 152), color);
  });
  cy += 52;
  // 4 — keeper roster with suspicion %
  const roster = rosterRows(game.level);
  const rosterH = 20 + roster.length * 13.5 + 3;
  panel(ctx, x, cy, w, rosterH);
  capsLabel(ctx, "⚓ KEEPERS", x + 8, cy + 14);
  roster.forEach((row, i) => {
    const ry = cy + 28 + i * 13.5;
    text(ctx, row.name, x + 8, ry, 10.5, row.pct >= 18 ? C.ink : C.dim, SANS, "left", row.pct >= 35 ? "bold" : "");
    text(ctx, row.label, x + w - 8, ry, 10, suspicionColor(row.pct), SANS, "right", row.pct >= 18 ? "bold" : "");
  });
  cy += rosterH + 4;
  // 5 — legend
  const legendH = 24 + 7 * 12.8 + 3;
  panel(ctx, x, cy, w, legendH);
  drawLegend(ctx, x, cy, w);
  cy += legendH + 4;
  // 6 — on-site timers
  panel(ctx, x, cy, w, 74);
  capsLabel(ctx, "◷ ON SITE", x + 8, cy + 14);
  siteTimerRows(game).forEach((row, i) => {
    const ry = cy + 28 + i * 13.5;
    text(ctx, row.name, x + 8, ry, 10.5, C.dim);
    text(ctx, row.value, x + w - 8, ry, 10.5, row.hot ? C.slack : C.ink, SANS, "right", row.hot ? "bold" : "");
  });
  cy += 78;
  // 7 — rounds checklist
  panel(ctx, x, cy, w, 64);
  drawRoundsChecklist(ctx, x, cy, w, game);
  // risk line pinned at rail foot if room
  text(ctx, bankCarryRiskLine(game), x + 2, y + LAYOUT.rail.h + 14, 9.5, C.faint);
}
