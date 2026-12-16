// Deterministic screenshot states (?shot=1..4): real game states at 30-50%
// progress, frozen for capture. Shot 1 is the cover: near miss, bank vs carry.
import { makeGame } from "./core/state.js";
import { takeIntoCarry } from "./systems/bankCarry.js";

function place(game, x, y, angle) {
  game.player.x = x; game.player.y = y; game.player.angle = angle;
}
function keeperAt(game, name, x, y, angle, suspicion, state, speech = "") {
  const k = game.level.keepers.find((kk) => kk.name === name);
  if (!k) return null;
  k.x = x; k.y = y; k.angle = angle; k.suspicion = suspicion; k.state = state;
  k.speech = speech; k.speechFor = speech ? 99 : 0;
  k.seenNow = state === "SEEN";
  return k;
}
function carryItems(game, values) {
  for (const v of values) takeIntoCarry(game, { value: v, name: "brass" });
}
export function shotGame(n) {
  if (n === 4) { const g = makeGame(1); g.mode = "title"; g.frozen = true; return g; }
  if (n === 2) {
    const g = makeGame(3); g.mode = "play"; g.frozen = true;
    g.roundTime = 6.0; g.alarm = 20; g.bells = 1; g.banked = 0;
    carryItems(g, [60]);
    place(g, 618, 214, -2.4);
    g.player.moving = true; g.player.sneaking = false; g.player.light = 0.86; g.player.hidden = false;
    g.footfall = "SOFT"; g.noiseRadius = 76;
    keeperAt(g, "HOLLIS", 560, 150, 0.72, 23, "SEARCHING", "Come out of the tanks.");
    keeperAt(g, "WREN", 636, 336, -2.15, 23, "SEARCHING", "Come out of the tanks.");
    keeperAt(g, "ANSEL", 150, 420, 0.2, 0, "ON ROUNDS");
    keeperAt(g, "MIRA", 360, 96, 2.8, 0, "ON ROUNDS");
    g.worstKeeper = g.level.keepers[0];
    g.badge = { text: "SEEN", kind: "seen", for: 99 };
    g.stateWord = "SEEN!";
    g.stateCause = "Seen! Break the line, find dark.";
    g.level.gate.sealedFor = 8;
    g.masking.t = 3.1; g.masking.active = false;
    g.timers.bellIn = 55;
    g.tools[0].count = 2; g.tools[1].count = 1; g.tools[2].count = 1;
    g.message = "Gate sealed 8s — recovery, not restart. Banked brass stays safe.";
    return g;
  }
  if (n === 3) {
    const g = makeGame(6); g.mode = "play"; g.frozen = true;
    g.roundTime = 4.5; g.alarm = 0; g.banked = 95;
    carryItems(g, [50]);
    place(g, 318, 172, 0.15);
    g.player.moving = true; g.player.sneaking = true; g.player.light = 0.18; g.player.hidden = true;
    g.footfall = "SOFT"; g.noiseRadius = 30;
    g.masking.window = 1.9; g.masking.t = 0; g.masking.active = true;
    if (g.level.cart) { g.level.cart.t = 0.42; g.level.cart.rect.x = 344; g.level.cart.rect.y = 96; g.level.cart.y = 96; }
    keeperAt(g, "BRACK", 150, 392, 0.1, 0, "ON ROUNDS");
    keeperAt(g, "HALEN", 468, 140, 3.0, 0, "ON ROUNDS");
    keeperAt(g, "MOSS", 640, 420, 3.1, 0, "ON ROUNDS");
    keeperAt(g, "TIDEA", 212, 72, 0.9, 0, "ON ROUNDS");
    g.worstKeeper = g.level.keepers[0];
    g.stateWord = "UNHEARD";
    g.stateCause = "The pumps hum. Nobody knows.";
    g.timers.bellIn = 41;
    g.tools[0].count = 2; g.tools[1].count = 0; g.tools[2].count = 0;
    g.message = "The sluice cart is cover that moves. Walk in its lee, on the pump beat.";
    g.floaters.push({ x: 300, y: 196, text: "MASKED BY PUMPS", for: 99, kind: "bank" });
    return g;
  }
  // Shot 1 (cover): round 4 near miss, BANK $180 safe vs CARRY $165 x1.75.
  const g = makeGame(4); g.mode = "play"; g.frozen = true;
  g.roundTime = 42.85; g.banked = 180; g.bells = 0; g.nearMisses = 1;
  carryItems(g, [60, 45, 60]);
  g.alarm = 12;
  place(g, 398, 248, -1.2);
  g.player.moving = false; g.player.sneaking = true; g.player.light = 0.22; g.player.hidden = true;
  g.player.surface = "grate";
  g.footfall = "CLATTER"; g.noiseRadius = 118;
  keeperAt(g, "VESK", 486, 176, 2.42, 45, "SEARCHING", "Who's by the gauges?");
  keeperAt(g, "LUNE", 212, 392, 0.15, 0, "ON ROUNDS");
  keeperAt(g, "FENN", 582, 458, 3.1, 0, "ON ROUNDS");
  keeperAt(g, "ODO", 84, 140, 0.7, 0, "ON ROUNDS");
  g.worstKeeper = g.level.keepers[0];
  g.badge = { text: "NEAR MISS", kind: "near", for: 99 };
  g.stateWord = "HUNTING ?";
  g.stateCause = "A lantern passed a hand's width away.";
  g.masking.t = 0; g.masking.active = true;
  g.timers.bellIn = 56;
  // two tide-glass already lifted (2/4)
  let glass = 0;
  for (const item of g.level.loot) if (item.kind === "glass" && glass < 2) { item.taken = true; glass += 1; }
  g.tools[0].count = 2; g.tools[1].count = 0; g.tools[2].count = 0;
  g.message = "Bank $180 is safe. Carry $165 pays $289 — if VESK does not lay a hand on you.";
  g.floaters.push({ x: 238, y: 196, text: "BANKED $180 SAFE", for: 99, kind: "bank" });
  return g;
}
export function shotFromUrl() {
  const m = /[?&]shot=([1-4])/.exec(location.search);
  return m ? Number(m[1]) : 0;
}
