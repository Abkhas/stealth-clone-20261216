// Scoring: banked face value + carried payout − tool spend − alarm, plus par.
import { carryPayout } from "./bankCarry.js";
import { ghostBonus } from "./objectives.js";
export function roundScore(game) {
  const parBonus = Math.max(0, Math.round((game.cfg.par - game.roundTime) * 2));
  const alarmPenalty = Math.round(game.alarm * 1.5);
  return {
    banked: game.banked,
    carried: carryPayout(game.carry),
    tools: game.toolSpend,
    parBonus, alarmPenalty,
    ghost: ghostBonus(game),
    total: game.banked + carryPayout(game.carry) - game.toolSpend + parBonus - alarmPenalty + ghostBonus(game),
  };
}
export function campaignGrade(total) {
  if (total >= 2600) return "S — slack-water ghost";
  if (total >= 1900) return "A — never read";
  if (total >= 1200) return "B — a murmur, no more";
  if (total >= 600) return "C — the bell knows your step";
  return "D — the keepers send regards";
}
