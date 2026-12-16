// Simulation tick: movement, light, noise, detection, AI, timers, loot,
// bank-or-carry, recovery and round completion — all systems, one order.
import { moveWithCollision, pointInAny } from "../world/collision.js";
import { solidsOf } from "../world/cover.js";
import { FIELD } from "../levels/levelFactory.js";
import { lightAt, snuffNearestLamp } from "../world/lightMap.js";
import { surfaceAt, footfallLabel } from "../world/surfaces.js";
import { tickLamps } from "../world/lamps.js";
import { tickGate, atGate } from "../world/doors.js";
import { tickSluiceCart } from "../world/movingCover.js";
import { nearBankChest } from "../world/bankChest.js";
import { tickMasking } from "../systems/masking.js";
import { tickSiteTimers } from "../systems/timers.js";
import { tickDetection } from "../systems/detection.js";
import { tickNoise } from "../systems/noise.js";
import { tickAlarm } from "../systems/alarm.js";
import { takeIntoCarry, bankCarry, carryMultiplier } from "../systems/bankCarry.js";
import { nearestLoot, prizeTaken } from "../systems/loot.js";
import { onSeen, onNearMiss, onCaught, tickBadge } from "../systems/recovery.js";
import { roundComplete } from "../systems/objectives.js";
import { roundScore, campaignGrade } from "../systems/scoring.js";
import { tickKeeperAi, keeperTouchingPlayer } from "../actors/keeperAi.js";
import { tickLampTender } from "../actors/lampTender.js";
import { tickSpeech, say, speechFor } from "../actors/speech.js";
import { reversePatrol } from "../world/patrol.js";
import { tickThrowables } from "../items/throwables.js";
import { landPebble } from "../items/pebble.js";
import { tickVeil } from "../items/inkVeil.js";
import { tickParticles, spawnParticles } from "../fx/particles.js";
import { tickFloaters, addFloater } from "../fx/floaters.js";
import { playerSpeed } from "../actors/player.js";
import { sfxBank, sfxBell } from "./audio.js";

function deriveStateWord(game) {
  const worst = game.worstKeeper;
  if (game.badge && game.badge.kind === "seen" && game.badge.for > 0) {
    game.stateWord = "SEEN!";
    return;
  }
  if (!worst || worst.suspicion < 18) {
    game.stateWord = "UNHEARD";
    if (!game.badge || game.badge.for <= 0) game.stateCause = "The pumps hum. Nobody knows.";
  } else if (worst.suspicion >= 70) {
    game.stateWord = "HUNTING ?";
    game.stateCause = `${worst.name} is hunting the last place you showed.`;
  } else {
    game.stateWord = "SEARCHING ?";
    game.stateCause = `${worst.name} half-read you — break the cone, find slack.`;
  }
}
function tickInteract(game, dt, input) {
  const p = game.player;
  if (!input.interact) { p.holdProgress = 0; p.holdTarget = null; return; }
  const loot = nearestLoot(game.level, p);
  const atBank = nearBankChest(p, game.level.bankChest) && game.carry.count > 0;
  let target = null, label = "", need = 0.6, done = null;
  if (loot && !(loot.kind === "prize" && loot.locked)) {
    target = loot; label = `TAKE $${loot.value}`; need = loot.holdTime;
    done = () => {
      loot.taken = true;
      takeIntoCarry(game, loot);
      game.prizeTaken = prizeTaken(game.level);
      addFloater(game, loot.x, loot.y - 20,
        `+$${loot.value} CARRY ×${carryMultiplier(game.carry).toFixed(2)}`, "loot");
      spawnParticles(game, loot.x, loot.y, "#e0aa4e", 12, 52);
      game.message = `${loot.name} carried. Bank it safe, or carry for ×${carryMultiplier(game.carry).toFixed(2)} at +${game.carry.count * 4}% alarm.`;
    };
  } else if (loot && loot.kind === "prize" && loot.locked) {
    game.message = `${loot.name} is locked — brass pick (3), or hold E for the long pick.`;
    target = loot; label = "LONG PICK"; need = 2.6;
    done = () => { loot.locked = false; game.message = "Case open. Hold E to lift the prize."; };
  } else if (atBank) {
    target = game.level.bankChest; label = `BANK $${game.carry.value}`; need = game.level.bankChest.holdTime;
    done = () => {
      const banked = bankCarry(game);
      addFloater(game, p.x, p.y - 30, `BANKED $${banked} SAFE`, "bank");
      spawnParticles(game, p.x, p.y, "#57d98d", 16, 64);
      sfxBank();
      game.message = `Banked $${banked} at face value. The multiplier is gone; so is the risk.`;
    };
  } else {
    target = "lamp"; label = "PINCH LAMP"; need = 0.4;
    done = () => {
      const lamp = snuffNearestLamp(game.level, p.x, p.y);
      if (lamp) {
        addFloater(game, lamp.x, lamp.y - 16, "LAMP PINCHED", "tool");
        game.message = "Lamp pinched. The tender will relight it — move in the slack.";
      }
    };
  }
  if (p.holdTarget !== label) { p.holdTarget = label; p.holdProgress = 0; }
  p.holdProgress += dt / need;
  if (p.holdProgress >= 1) { p.holdProgress = 0; p.holdTarget = null; if (done) done(); }
}
export function tickSimulation(game, dt, input) {
  if (game.mode !== "play") return;
  game.onSeen = (keeper) => onSeen(game, keeper);
  game.onNearMiss = (keeper) => onNearMiss(game, keeper);
  game.roundTime += dt;
  const p = game.player;
  p.sneaking = input.sneak;
  p.moving = input.axis.moving;
  if (p.moving) {
    p.angle = Math.atan2(input.axis.y, input.axis.x);
    p.stepPhase += dt * (p.sneaking ? 5 : 8);
    const v = playerSpeed(p) * dt;
    moveWithCollision(p, input.axis.x * v, input.axis.y * v, p.radius, solidsOf(game.level), FIELD);
  }
  p.surface = surfaceAt(game.level, p.x, p.y);
  p.light = lightAt(game.level, p.x, p.y);
  p.hidden = p.light < 0.28 || pointInAny(p.x, p.y, game.level.shadowZones) || p.veilFor > 0;
  game.footfall = footfallLabel(p.surface, p.sneaking, p.moving);
  tickMasking(game.masking, dt);
  tickSiteTimers(game, dt, () => {
    game.bells += 1;
    game.alarm = Math.max(0, game.alarm - 4);
    for (const k of game.level.keepers) { reversePatrol(k); say(k, speechFor("bell", k.name.length), 2); }
    game.message = "Tide bell: rounds reverse, alarm eases. Learn the new lanes.";
    sfxBell();
  });
  tickLamps(game.level, dt);
  tickGate(game.level.gate, dt);
  tickSluiceCart(game.level.cart, dt);
  tickLampTender(game.level.tender, game.level, dt);
  tickNoise(game, dt);
  tickDetection(game, dt);
  tickKeeperAi(game, dt);
  tickSpeech(game.level.keepers, dt);
  tickAlarm(game, dt);
  tickBadge(game, dt);
  tickVeil(game, dt);
  tickThrowables(game, dt, (th) => landPebble(game, th.x, th.y));
  tickParticles(game, dt);
  tickFloaters(game, dt);
  if (p.caughtFlash > 0) p.caughtFlash -= dt;
  tickInteract(game, dt, input);
  const toucher = keeperTouchingPlayer(game);
  if (toucher) onCaught(game, toucher);
  game.atGate = atGate(p, game.level.gate);
  deriveStateWord(game);
  if (roundComplete(game.cfg, game)) {
    game.lastScore = roundScore(game);
    game.campaignTotal += game.lastScore.total;
    game.completedRounds += 1;
    game.campaignGrade = campaignGrade(game.campaignTotal);
    game.mode = "roundEnd";
  }
}
