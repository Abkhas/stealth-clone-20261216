// A named lock-keeper: lantern cone, suspicion %, state ladder, speech.
import { makePatrol } from "../world/patrol.js";
export function makeKeeper(name, route, speed = 44) {
  const [x, y] = route[0];
  return {
    name, x, y, angle: 0.6, radius: 11,
    patrol: makePatrol(route, speed),
    suspicion: 0, state: "ON ROUNDS", seenNow: false, heardNow: false,
    lastSeen: null, investigate: null, investigateFor: 0,
    speech: "", speechFor: 0, nearMissArmed: false, remembers: false,
    coneRange: 196, coneHalf: 0.62,
  };
}
export function keeperStateFor(suspicion, seenNow) {
  if (seenNow && suspicion >= 99) return "SEEN";
  if (suspicion >= 70) return "HUNTING";
  if (suspicion >= 18) return "SEARCHING";
  return "ON ROUNDS";
}
export function keeperLabel(keeper) {
  const pct = Math.round(keeper.suspicion);
  if (keeper.state === "ON ROUNDS") return keeper.name;
  return `${keeper.state === "SEEN" ? "!" : "?"} ${pct}% ${keeper.name}`;
}
