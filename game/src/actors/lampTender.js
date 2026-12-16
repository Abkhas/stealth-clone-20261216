// The lamp-tender: a slow NPC who relights snuffed lamps on his own round.
import { dist, angleTo, turnToward } from "../core/math2.js";
export function makeLampTender(route) {
  return { name: "TENDER", x: route[0][0], y: route[0][1], angle: 0, route, index: 0, pause: 0 };
}
export function tickLampTender(tender, level, dt) {
  if (!tender) return;
  const dark = level.lamps.find((l) => !l.lit);
  const target = dark ? [dark.x, dark.y + 18] : tender.route[tender.index % tender.route.length];
  const d = dist(tender.x, tender.y, target[0], target[1]);
  if (d < 8) {
    if (dark) { dark.lit = true; dark.relightIn = 0; }
    else tender.index += 1;
    return;
  }
  tender.angle = turnToward(tender.angle, angleTo(tender.x, tender.y, target[0], target[1]), dt * 2.2);
  tender.x += Math.cos(tender.angle) * 36 * dt;
  tender.y += Math.sin(tender.angle) * 36 * dt;
}
export const tenderLabel = (level) => (level.lamps.some((l) => !l.lit) ? "relighting" : "on his round");
