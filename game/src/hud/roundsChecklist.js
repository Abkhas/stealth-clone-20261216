// Rounds checklist on the rail: done, current and next, with the x/7 count.
import { C, text, capsLabel } from "./theme.js";
import { CAMPAIGN } from "../levels/campaign.js";
export function drawRoundsChecklist(ctx, x, y, w, game) {
  capsLabel(ctx, "⚓ ROUNDS", x + 8, y + 14);
  text(ctx, `${game.round} / 7`, x + w - 8, y + 14, 10, C.dim, undefined, "right", "bold");
  const start = Math.max(0, Math.min(game.round - 2, CAMPAIGN.length - 3));
  for (let i = 0; i < 3; i++) {
    const cfg = CAMPAIGN[start + i];
    if (!cfg) break;
    const ry = y + 27 + i * 13.5;
    const done = cfg.n < game.round, current = cfg.n === game.round;
    const mark = done ? "✓" : current ? "▶" : "·";
    const color = done ? C.slack : current ? C.amber : C.faint;
    text(ctx, `${mark} ${cfg.n}. ${cfg.name}`, x + 8, ry, 10.5, color, undefined, "left", current ? "bold" : "");
  }
  return 64;
}
