// Prizes and tide-glass: the named theft and the optional counted sparkle.
export const PRIZE_NAMES = [
  "Moon-Tide Chart", "First Gauge", "Harbour Ledger", "Bell Clapper",
  "Salt Crown", "Drowned Astrolabe", "Keeper's Seal",
];
export function prizeLabel(prize) {
  return prize.locked ? `${prize.name} $${prize.value} · locked` : `${prize.name} $${prize.value}`;
}
export function glassLabel(taken, total) { return `TIDE-GLASS ${taken}/${total}`; }
