// Campaign save in localStorage: unlocked round and best campaign take.
const KEY = "lowwater-save-v1";
export function loadSave() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* private mode: play without saving */ }
  return { unlocked: 1, bestTake: 0 };
}
export function storeSave(save) {
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* ignore */ }
}
export function recordRound(save, round, campaignTotal) {
  save.unlocked = Math.max(save.unlocked, Math.min(7, round + 1));
  save.bestTake = Math.max(save.bestTake, campaignTotal);
  storeSave(save);
  return save;
}
