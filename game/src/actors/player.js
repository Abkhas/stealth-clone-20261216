// The intruder: a green-ringed figure who reads gauges and lifts brass.
export function makePlayer(x, y) {
  return {
    x, y, angle: -Math.PI / 2, radius: 11, sneaking: false, moving: false,
    surface: "slate", light: 0.2, hidden: false, holdProgress: 0, holdTarget: null,
    veilFor: 0, caughtFlash: 0, stepPhase: 0,
  };
}
export function playerSpeed(player) { return player.sneaking ? 84 : 152; }
export function playerStateWord(player) {
  if (player.veilFor > 0) return "VEILED";
  if (player.hidden) return "IN THE SLACK";
  if (player.sneaking) return "SNEAKING";
  return "WALKING";
}
