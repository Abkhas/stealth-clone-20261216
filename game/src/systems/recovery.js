// Recovery: SEEN is a setback with a price, never a restart screen.
// The gate seals, the alarm jumps, and breaking the cone earns the slack back.
import { raiseAlarm } from "./alarm.js";
import { sealGate } from "../world/doors.js";
import { dropCarry } from "./bankCarry.js";
import { sfxSeen } from "../core/audio.js";

export function onSeen(game, keeper) {
  raiseAlarm(game, 18, `${keeper.name} read you in the lamplight`);
  sealGate(game.level.gate, 8);
  keeper.suspicion = 62;
  game.badge = { text: "SEEN", kind: "seen", for: 2.4 };
  game.stateWord = "SEEN!";
  game.stateCause = "Seen! Break the line, find dark.";
  sfxSeen();
}
export function onNearMiss(game, keeper) {
  game.badge = { text: "NEAR MISS", kind: "near", for: 2.2 };
  game.nearMisses += 1;
  game.stateCause = `A lantern passed a hand's width away. ${keeper.name} remembers.`;
}
export function onCaught(game, keeper) {
  // Touched while hunting: the carry drops where you stand, the bank is safe.
  const lost = dropCarry(game);
  raiseAlarm(game, 25, `${keeper.name} laid a hand on you`);
  sealGate(game.level.gate, 10);
  game.player.x = game.level.playerStart.x;
  game.player.y = game.level.playerStart.y;
  game.player.caughtFlash = 1.4;
  game.badge = { text: lost > 0 ? `CAUGHT · DROPPED $${lost}` : "CAUGHT", kind: "seen", for: 3 };
  game.stateCause = lost > 0
    ? `Caught: carried $${lost} dropped. Banked $${game.banked} is safe.`
    : "Caught empty-handed. The bank chest keeps what it holds.";
  for (const k of game.level.keepers) k.suspicion = Math.min(k.suspicion, 40);
  sfxSeen();
}
export function tickBadge(game, dt) {
  if (game.badge && game.badge.for > 0) game.badge.for -= dt;
}
