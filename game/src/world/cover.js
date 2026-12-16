// Cover: gauge tanks, chart cabinets and crates that break a lantern cone.
export function makeCover(x, y, w, h, kind) {
  return { x, y, w, h, kind, tall: kind !== "crate" };
}
export const COVER_KINDS = {
  tank: { label: "gauge tank", fill: "#24404a", edge: "#4d7a86" },
  cabinet: { label: "chart cabinet", fill: "#2c3a2e", edge: "#5d7a58" },
  crate: { label: "brass crate", fill: "#3a2f1e", edge: "#8a6f3c" },
  bales: { label: "rush bales: hide here", fill: "#33402a", edge: "#718355" },
};
export function coverBlockers(level) {
  return [...level.walls, ...level.covers.filter((c) => c.tall), ...(level.cart ? [level.cart.rect] : [])];
}
export function solidsOf(level) {
  return [...level.walls, ...level.covers, ...(level.cart ? [level.cart.rect] : [])];
}
