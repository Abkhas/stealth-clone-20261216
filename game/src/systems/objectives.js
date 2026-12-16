// Objectives per round kind: stealth rounds are exits, heist rounds are thefts.
export function objectiveLine(cfg, game) {
  if (cfg.kind === "HEIST") {
    return game.prizeTaken ? "Prize lifted — out by the tide gate" : `Steal the ${cfg.prizeName}`;
  }
  return "Slip out by the tide gate unseen";
}
export function roundComplete(cfg, game) {
  if (!game.atGate) return false;
  if (game.level.gate.sealedFor > 0) return false;
  if (cfg.kind === "HEIST" && !game.prizeTaken) return false;
  return true;
}
export function ghostBonus(game) {
  return game.alarm < 5 && game.nearMisses === 0 ? 100 : 0;
}
