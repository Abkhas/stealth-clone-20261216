// Site timers on the rail: tide bell, lamp-tender, sluice cart, gauge sweep.
import { fmtClock } from "../core/math2.js";
import { cartLabel } from "../world/movingCover.js";
import { tenderLabel } from "../actors/lampTender.js";
import { maskingReadout } from "./masking.js";
export function makeSiteTimers() {
  return { bellIn: 56, bellPeriod: 56, sweepIn: 18, sweepPeriod: 24 };
}
export function tickSiteTimers(game, dt, onBell) {
  const t = game.timers;
  t.bellIn -= dt; t.sweepIn -= dt;
  if (t.bellIn <= 0) { t.bellIn = t.bellPeriod; onBell(); }
  if (t.sweepIn <= 0) t.sweepIn = t.sweepPeriod;
}
export function siteTimerRows(game) {
  const mask = maskingReadout(game.masking);
  return [
    { name: "Pump beat", value: mask.text, hot: mask.hot },
    { name: "Tide bell", value: fmtClock(game.timers.bellIn).slice(0, 4), hot: game.timers.bellIn < 6 },
    { name: "Lamp-tender", value: tenderLabel(game.level), hot: false },
    { name: "Sluice cart", value: game.level.cart ? cartLabel(game.level.cart) : "—", hot: false },
  ];
}
