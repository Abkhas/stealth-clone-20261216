// Global alarm %: rises on SEEN and on a catch, drains in the slack, and
// never falls below the floor your carried brass imposes.
import { clamp } from "../core/math2.js";
import { carryAlarmFloor } from "./bankCarry.js";
export function alarmWord(alarm) {
  if (alarm >= 75) return "LOCKDOWN";
  if (alarm >= 45) return "HUNTING";
  if (alarm >= 18) return "MURMURS";
  if (alarm > 0) return "STIRRED";
  return "HUSHED";
}
export function raiseAlarm(game, amount, cause) {
  game.alarm = clamp(game.alarm + amount, 0, 100);
  game.alarmCause = cause;
  game.alarmFlash = 1.2;
  return game.alarm;
}
export function tickAlarm(game, dt) {
  const floor = carryAlarmFloor(game.carry);
  const drain = game.player.hidden ? 2.4 : 1.15;
  game.alarm = clamp(Math.max(floor, game.alarm - drain * dt), 0, 100);
  if (game.alarmFlash > 0) game.alarmFlash -= dt;
}
export function alarmSegments(alarm) {
  const filled = Math.round((alarm / 100) * 10);
  return Array.from({ length: 10 }, (_, i) => i < filled);
}
