// Light map: lamp pools and keeper lanterns decide how fast you are read.
import { dist } from "../core/math2.js";
export function lightAt(level, x, y) {
  let light = 0.16; // moonlit slate baseline
  for (const lamp of level.lamps) {
    if (!lamp.lit) continue;
    const d = dist(x, y, lamp.x, lamp.y);
    if (d < lamp.radius) light = Math.max(light, 1 - (d / lamp.radius) * 0.55);
  }
  for (const zone of level.shadowZones) {
    if (x >= zone.x && x <= zone.x + zone.w && y >= zone.y && y <= zone.y + zone.h) light = Math.min(light, 0.1);
  }
  return Math.max(0.05, Math.min(1, light));
}
export function lightLabel(light, hidden) {
  if (hidden) return "IN THE SLACK";
  if (light < 0.28) return "IN THE SLACK";
  if (light < 0.62) return "HALF-LIT";
  return "LAMPLIGHT";
}
export function snuffNearestLamp(level, x, y, reach = 34) {
  let best = null, bestD = reach;
  for (const lamp of level.lamps) {
    const d = dist(x, y, lamp.x, lamp.y);
    if (lamp.lit && d < bestD) { best = lamp; bestD = d; }
  }
  if (best) { best.lit = false; best.relightIn = 26; }
  return best;
}
