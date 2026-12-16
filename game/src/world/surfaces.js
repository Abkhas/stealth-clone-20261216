// Floor surfaces: iron grates clatter, wet slate is soft, rush mats are silent.
import { pointInAny } from "./collision.js";
export const SURFACES = {
  grate: { label: "CLATTER", noiseRadius: 152, color: "#3d2f22" },
  slate: { label: "SOFT", noiseRadius: 76, color: "#16262c" },
  mat: { label: "HUSHED", noiseRadius: 30, color: "#1d3026" },
};
export function surfaceAt(level, x, y) {
  if (pointInAny(x, y, level.grates)) return "grate";
  if (pointInAny(x, y, level.mats)) return "mat";
  return "slate";
}
export function footfallLabel(surface, sneaking, moving) {
  if (!moving) return "STILL";
  if (sneaking) return surface === "grate" ? "SOFT" : "HUSHED";
  return SURFACES[surface].label;
}
