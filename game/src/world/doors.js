// Doors and the tide gate: the one way out, sealed briefly when you are seen.
export function makeTideGate(x, y) {
  return { x, y, w: 14, h: 54, name: "TIDE GATE", sealedFor: 0, needsPrize: false };
}
export function tickGate(gate, dt) { if (gate.sealedFor > 0) gate.sealedFor = Math.max(0, gate.sealedFor - dt); }
export function sealGate(gate, seconds) { gate.sealedFor = Math.max(gate.sealedFor, seconds); }
export function gateStateLabel(gate, hasPrize) {
  if (gate.sealedFor > 0) return `SEALED ${Math.ceil(gate.sealedFor)}s`;
  if (gate.needsPrize && !hasPrize) return "lift the prize first";
  return "slip out unseen";
}
export function atGate(player, gate) {
  return Math.abs(player.x - gate.x) < 30 && Math.abs(player.y - (gate.y + gate.h / 2)) < 42;
}
