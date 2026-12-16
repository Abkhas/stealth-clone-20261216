// Detection: cone + line of sight + light + posture -> suspicion % per keeper.
// Recoverable by design: break the cone and suspicion drains; only a full
// 100% read (or a touch while hunting) raises the alarm, and even then the
// gate seals for seconds, not forever.
import { dist, angleTo, angleDiff, clamp } from "../core/math2.js";
import { hasLineOfSight } from "../world/raycast.js";
import { coverBlockers } from "../world/cover.js";
import { keeperStateFor } from "../actors/keeper.js";
import { say, speechFor } from "../actors/speech.js";

export function keeperSeesPlayer(keeper, player, level) {
  const d = dist(keeper.x, keeper.y, player.x, player.y);
  if (d > keeper.coneRange) return { seen: false, d };
  const facing = Math.abs(angleDiff(angleTo(keeper.x, keeper.y, player.x, player.y), keeper.angle));
  const peripheral = d < 34; // felt at arm's length whatever the facing
  if (!peripheral && facing > keeper.coneHalf) return { seen: false, d };
  if (!hasLineOfSight(keeper.x, keeper.y, player.x, player.y, coverBlockers(level))) return { seen: false, d };
  return { seen: true, d };
}
export function suspicionRate(keeper, player, d) {
  const closeness = 1 - clamp(d / keeper.coneRange, 0, 1);
  let rate = 14 + closeness * 58;                 // 14%/s at cone edge, 72%/s close
  rate *= 0.35 + player.light * 0.95;             // lamplight reads fast, slack slow
  if (player.sneaking) rate *= 0.62;
  if (player.hidden) rate *= 0.3;
  if (player.veilFor > 0) rate *= 0.12;
  if (!player.moving) rate *= 0.8;
  return rate;
}
export function tickDetection(game, dt) {
  const { level, player } = game;
  let worst = null;
  for (const keeper of level.keepers) {
    const { seen, d } = keeperSeesPlayer(keeper, player, level);
    keeper.seenNow = seen;
    if (seen) {
      const before = keeper.suspicion;
      keeper.suspicion = clamp(keeper.suspicion + suspicionRate(keeper, player, d) * dt, 0, 100);
      keeper.lastSeen = { x: player.x, y: player.y };
      if (before < 35 && keeper.suspicion >= 35) {
        keeper.nearMissArmed = true;
        say(keeper, speechFor("glimpsed", keeper.name.length + game.round), 2.4);
      }
      if (keeper.suspicion >= 100 && !keeper.countedSeen) {
        keeper.countedSeen = true;
        game.onSeen(keeper);
      }
    } else {
      const drain = player.hidden ? 11 : 6.5;
      keeper.suspicion = clamp(keeper.suspicion - drain * dt, 0, 100);
      if (keeper.suspicion < 55) keeper.countedSeen = false;
      if (keeper.nearMissArmed && keeper.suspicion < 30) {
        keeper.nearMissArmed = false;
        keeper.remembers = true;
        game.onNearMiss(keeper);
        say(keeper, speechFor("lost", keeper.name.length), 2.2);
      }
    }
    keeper.state = keeperStateFor(keeper.suspicion, seen);
    if (!worst || keeper.suspicion > worst.suspicion) worst = keeper;
  }
  game.worstKeeper = worst;
  return worst;
}
