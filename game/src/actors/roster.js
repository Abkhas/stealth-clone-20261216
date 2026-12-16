// Keeper roster rows for the rail: name, state ladder word, suspicion %.
export function rosterRows(level) {
  return level.keepers.map((k) => ({
    name: k.name,
    state: k.state,
    pct: Math.round(k.suspicion),
    remembers: k.remembers,
    label: k.state === "ON ROUNDS"
      ? (k.remembers ? "ON ROUNDS · remembers" : "ON ROUNDS")
      : `${k.state} ${Math.round(k.suspicion)}%`,
  }));
}
export function worstRosterRow(level) {
  return rosterRows(level).sort((a, b) => b.pct - a.pct)[0];
}
