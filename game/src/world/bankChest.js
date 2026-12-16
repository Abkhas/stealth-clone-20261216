// The bank chest: hold E to make carried brass safe, forfeiting the multiplier.
import { dist } from "../core/math2.js";
export function makeBankChest(x, y) {
  return { x, y, w: 44, h: 30, name: "BANK CHEST", holdTime: 1.1 };
}
export function nearBankChest(player, chest, reach = 46) {
  return dist(player.x, player.y, chest.x + chest.w / 2, chest.y + chest.h / 2) < reach;
}
export function bankChestLabel(game) {
  if (game.carry.count === 0) return "BANK CHEST";
  return `E BANK $${game.carry.value}`;
}
