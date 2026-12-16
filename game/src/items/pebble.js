// Pebble lure: cheap, loud, honest. Keepers walk to the clatter, not to you.
import { emitClatter } from "../systems/noise.js";
import { sfxClatter } from "../core/audio.js";
export const PEBBLE = { noiseRadius: 178, price: 25 };
export function landPebble(game, x, y) {
  sfxClatter();
  const drawn = emitClatter(game, x, y, PEBBLE.noiseRadius);
  game.floaters.push({ x, y: y - 14, text: drawn ? `CLATTER · ${drawn} drawn` : "CLATTER", for: 1.6, kind: "noise" });
  return drawn;
}
