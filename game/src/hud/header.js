// Header: round + objective, brand, ALARM bar + %, BANK vs CARRY, timer, $.
import { C, panel, text, capsLabel, SERIF, SANS } from "./theme.js";
import { LAYOUT } from "../core/layout.js";
import { fmtClock, money } from "../core/math2.js";
import { drawAlarmMeter } from "./meters.js";
import { alarmWord } from "../systems/alarm.js";
import { carryMultiplier, carryPayout, carryAlarmFloor } from "../systems/bankCarry.js";
import { objectiveLine } from "../systems/objectives.js";

export function drawHeader(ctx, game) {
  const { x, y, w, h } = LAYOUT.header;
  panel(ctx, x, y, w, h);
  // round badge + name + objective
  ctx.fillStyle = "#17333b"; ctx.beginPath(); ctx.arc(x + 18, y + 19, 12, 0, 7); ctx.fill();
  ctx.strokeStyle = C.brass; ctx.stroke();
  text(ctx, String(game.round), x + 18, y + 24, 14, C.amber, SERIF, "center", "bold");
  text(ctx, game.cfg.name, x + 38, y + 17, 15, C.ink, SERIF, "left", "bold");
  text(ctx, `▸ ${objectiveLine(game.cfg, game)}`, x + 38, y + 32, 10.5, C.dim);
  // brand
  text(ctx, "L O W W A T E R", x + 318, y + 24, 12, C.faint, SERIF, "center", "bold");
  // alarm
  const ax = x + 404;
  ctx.strokeStyle = C.panelEdge; ctx.strokeRect(ax + 0.5, y + 4.5, 178, h - 9);
  capsLabel(ctx, "ALARM", ax + 8, y + 16, C.dim);
  drawAlarmMeter(ctx, ax + 8, y + 20, game.alarm);
  text(ctx, `${Math.round(game.alarm)}%`, ax + 170, y + 17, 13, game.alarm >= 45 ? C.seen : C.ink, SANS, "right", "bold");
  text(ctx, alarmWord(game.alarm).toLowerCase(), ax + 170, y + 31, 9.5, C.faint, SANS, "right");
  // BANK vs CARRY — the priced decision, always in the header
  const bx = x + 588;
  ctx.strokeStyle = "#3a5a3a"; ctx.strokeRect(bx + 0.5, y + 4.5, 262, h - 9);
  const c = game.carry;
  text(ctx, `BANK ${money(game.banked)} safe`, bx + 8, y + 16, 11.5, C.slack, SANS, "left", "bold");
  if (c.count > 0) {
    text(ctx, `CARRY ${money(c.value)} ×${carryMultiplier(c).toFixed(2)} = ${money(carryPayout(c))}`, bx + 254, y + 16, 11.5, C.amber, SANS, "right", "bold");
    text(ctx, `alarm +${carryAlarmFloor(c)}% · caught drops ${money(carryPayout(c))}`, bx + 8, y + 31, 10, "#e0a08a");
  } else {
    text(ctx, "CARRY $0", bx + 254, y + 16, 11.5, C.dim, SANS, "right", "bold");
    text(ctx, "carry brass: ×1.25/item, +4% alarm each", bx + 8, y + 31, 10, C.faint);
  }
  // timer + take
  text(ctx, fmtClock(game.roundTime), x + w - 92, y + 25, 19, C.ink, SERIF, "right", "bold");
  text(ctx, money(game.banked + carryPayout(game.carry) - game.toolSpend), x + w - 10, y + 25, 15, C.amber, SERIF, "right", "bold");
}
