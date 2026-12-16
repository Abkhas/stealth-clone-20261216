// BANK vs CARRY — the priced decision. Banked brass is safe at face value.
// Carried brass pays a multiplier that grows per item, but each item raises
// the alarm floor by 4% and the whole carry is dropped if you are caught.
export const CARRY_STEP = 0.25;      // +25% multiplier per carried item
export const CARRY_ALARM_PER_ITEM = 4; // alarm floor +% per carried item
export function makeCarry() { return { count: 0, value: 0, items: [] }; }
export function carryMultiplier(carry) {
  return carry.count === 0 ? 1 : 1 + CARRY_STEP * carry.count;
}
export function carryPayout(carry) { return Math.round(carry.value * carryMultiplier(carry)); }
export function carryAlarmFloor(carry) { return carry.count * CARRY_ALARM_PER_ITEM; }
export function carryDropLoss(carry) { return carryPayout(carry); }
export function takeIntoCarry(game, item) {
  game.carry.count += 1;
  game.carry.value += item.value;
  game.carry.items.push(item.name);
  game.alarm = Math.max(game.alarm, carryAlarmFloor(game.carry));
  return game.carry;
}
export function bankCarry(game) {
  const banked = game.carry.value;
  game.banked += banked;
  game.carry = makeCarry();
  return banked;
}
export function dropCarry(game) {
  const lost = carryDropLoss(game.carry);
  game.carry = makeCarry();
  return lost;
}
export function bankCarryLine(game) {
  const c = game.carry;
  if (c.count === 0) return `BANK $${game.banked} safe · CARRY $0`;
  return `BANK $${game.banked} safe · CARRY $${c.value} ×${carryMultiplier(c).toFixed(2)} = $${carryPayout(c)}`;
}
export function bankCarryRiskLine(game) {
  const c = game.carry;
  if (c.count === 0) return "carry brass for ×1.25/item, +4% alarm each";
  return `alarm +${carryAlarmFloor(c)}% · caught = drop $${carryDropLoss(c)}`;
}
