// Game state: one object every system reads and writes, rebuilt per round.
import { CAMPAIGN } from "../levels/campaign.js";
import { buildLevel } from "../levels/levelFactory.js";
import { makePlayer } from "../actors/player.js";
import { makeToolBelt } from "../items/tools.js";
import { makeCarry } from "../systems/bankCarry.js";
import { makeMasking } from "../systems/masking.js";
import { makeSiteTimers } from "../systems/timers.js";

export function makeGame(round = 1) {
  const cfg = CAMPAIGN[round - 1];
  const level = buildLevel(cfg);
  return {
    mode: "title", round, cfg, level,
    player: makePlayer(level.playerStart.x, level.playerStart.y),
    tools: makeToolBelt(), activeTool: "pebble",
    banked: 0, carry: makeCarry(), toolSpend: 0,
    alarm: 0, alarmCause: "", alarmFlash: 0,
    masking: makeMasking(), timers: makeSiteTimers(),
    roundTime: 0, bells: 0, nearMisses: 0,
    footfall: "STILL", noiseRadius: 0,
    stateWord: "UNHEARD", stateCause: "The pumps hum. Nobody knows.",
    badge: null, worstKeeper: null, prizeTaken: false, atGate: false,
    throwables: [], particles: [], floaters: [], particleSeed: 0,
    message: "", aim: null, lastScore: null, campaignTotal: 0, campaignGrade: "",
    completedRounds: 0,
  };
}
export function startRound(game, round) {
  const keepTotal = game.campaignTotal;
  const fresh = makeGame(round);
  fresh.mode = "play";
  fresh.campaignTotal = keepTotal;
  fresh.completedRounds = game.completedRounds;
  return fresh;
}
