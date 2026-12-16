// Keeper AI: patrol the dotted round, investigate clatter, hunt the last
// seen point, then cool back onto the route. Speed rises with suspicion,
// and a keeper who remembers a near miss patrols faster next round.
import { dist, angleTo, turnToward } from "../core/math2.js";
import { stepPatrol } from "../world/patrol.js";
import { say, speechFor } from "./speech.js";

function moveToward(keeper, target, speed, dt) {
  const d = dist(keeper.x, keeper.y, target.x, target.y);
  if (d < 7) return true;
  keeper.angle = turnToward(keeper.angle, angleTo(keeper.x, keeper.y, target.x, target.y), dt * 3.2);
  keeper.x += Math.cos(keeper.angle) * Math.min(speed * dt, d);
  keeper.y += Math.sin(keeper.angle) * Math.min(speed * dt, d);
  return false;
}
export function tickKeeperAi(game, dt) {
  for (const keeper of game.level.keepers) {
    if (keeper.investigateFor > 0) keeper.investigateFor -= dt;
    if (keeper.state === "HUNTING" || keeper.state === "SEEN") {
      const target = keeper.seenNow ? game.player : keeper.lastSeen;
      if (target) moveToward(keeper, target, 74, dt);
      if (!keeper.speech && keeper.suspicion > 82) say(keeper, speechFor("hunting", keeper.name.length), 2.4);
    } else if (keeper.investigate && keeper.investigateFor > 0) {
      if (moveToward(keeper, keeper.investigate, 62, dt)) {
        keeper.angle += dt * 1.7; // look around the clatter point
      }
    } else if (keeper.suspicion >= 35 && keeper.lastSeen) {
      moveToward(keeper, keeper.lastSeen, 56, dt);
    } else {
      const rememberBoost = keeper.remembers ? 1.14 : 1;
      stepPatrol(keeper, dt, rememberBoost * (1 + game.alarm / 320));
    }
  }
}
export function keeperTouchingPlayer(game) {
  return game.level.keepers.find((k) =>
    k.suspicion >= 55 && dist(k.x, k.y, game.player.x, game.player.y) < 21) || null;
}
