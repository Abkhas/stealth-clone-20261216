// Noise: footfall radius by surface and posture, masked by the pump beat.
// A keeper inside the radius hears you and comes to look — where noise lands
// is drawn as a ring around the player.
import { dist, clamp } from "../core/math2.js";
import { SURFACES } from "../world/surfaces.js";
import { say, speechFor } from "../actors/speech.js";

export function footfallRadius(game) {
  const { player } = game;
  if (!player.moving) return 0;
  let r = SURFACES[player.surface].noiseRadius;
  if (player.sneaking) r *= player.surface === "grate" ? 0.42 : 0.45;
  if (game.masking.active) r *= 0.14; // the pumps swallow the step
  return r;
}
export function tickNoise(game, dt) {
  const radius = footfallRadius(game);
  game.noiseRadius = radius;
  if (radius <= 0) return;
  for (const keeper of game.level.keepers) {
    const d = dist(keeper.x, keeper.y, game.player.x, game.player.y);
    keeper.heardNow = d < radius;
    if (keeper.heardNow) {
      const loud = game.player.surface === "grate" && !game.player.sneaking;
      keeper.suspicion = clamp(keeper.suspicion + (loud ? 26 : 13) * dt, 0, 96);
      keeper.investigate = { x: game.player.x, y: game.player.y };
      keeper.investigateFor = 2.2;
      if (!keeper.speech) say(keeper, speechFor("heard", keeper.name.length + 3), 2.2);
    }
  }
}
export function emitClatter(game, x, y, radius = 170) {
  // A thrown pebble: keepers in earshot investigate the landing point.
  let drawn = 0;
  for (const keeper of game.level.keepers) {
    if (dist(keeper.x, keeper.y, x, y) < radius) {
      keeper.investigate = { x, y };
      keeper.investigateFor = 3.4;
      keeper.suspicion = clamp(keeper.suspicion + 12, 0, 92);
      say(keeper, speechFor("lure", keeper.name.length + drawn), 2.4);
      drawn += 1;
    }
  }
  return drawn;
}
