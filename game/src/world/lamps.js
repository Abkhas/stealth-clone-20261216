// Wall lamps: pools of light the player can snuff and the tender relights.
export function makeLamp(x, y, radius = 86) {
  return { x, y, radius, lit: true, relightIn: 0, flicker: Math.random() * 6 };
}
export function tickLamps(level, dt) {
  for (const lamp of level.lamps) {
    lamp.flicker += dt * 7;
    if (!lamp.lit && lamp.relightIn > 0) {
      lamp.relightIn -= dt;
      if (lamp.relightIn <= 0) lamp.lit = true;
    }
  }
}
export const litLampCount = (level) => level.lamps.filter((l) => l.lit).length;
