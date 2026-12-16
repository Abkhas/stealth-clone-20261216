// Props: cover blocks, lamps, loot, prize case, bank chest, tide gate, cart.
import { C, text, SANS } from "../hud/theme.js";
import { COVER_KINDS } from "../world/cover.js";
import { drawLampPool } from "../fx/cones.js";
import { bankChestLabel } from "../world/bankChest.js";
import { gateStateLabel } from "../world/doors.js";
import { prizeLabel } from "../items/prizes.js";

export function drawCover(ctx, level) {
  for (const c of level.covers) {
    const kind = COVER_KINDS[c.kind];
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(c.x + 3, c.y + 4, c.w, c.h);
    ctx.fillStyle = kind.fill; ctx.fillRect(c.x, c.y, c.w, c.h);
    ctx.strokeStyle = kind.edge; ctx.lineWidth = 1.4; ctx.strokeRect(c.x + 0.7, c.y + 0.7, c.w - 1.4, c.h - 1.4);
    ctx.strokeStyle = "rgba(255,255,255,0.10)"; ctx.lineWidth = 1;
    if (c.kind === "tank") {
      ctx.beginPath(); ctx.arc(c.x + c.w / 2, c.y + c.h / 2, Math.min(c.w, c.h) / 3, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(c.x + c.w / 2, c.y + c.h / 2);
      ctx.lineTo(c.x + c.w / 2 + 9, c.y + c.h / 2 - 7); ctx.stroke();
    } else if (c.kind === "cabinet") {
      for (let x = c.x + 10; x < c.x + c.w - 4; x += 12) {
        ctx.beginPath(); ctx.moveTo(x, c.y + 3); ctx.lineTo(x, c.y + c.h - 3); ctx.stroke();
      }
    } else if (c.kind === "bales") {
      for (let x = c.x + 6; x < c.x + c.w; x += 9) {
        ctx.beginPath(); ctx.moveTo(x, c.y + c.h - 3); ctx.lineTo(x + 3, c.y + 3); ctx.stroke();
      }
    } else {
      ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(c.x + c.w, c.y + c.h);
      ctx.moveTo(c.x + c.w, c.y); ctx.lineTo(c.x, c.y + c.h); ctx.stroke();
    }
  }
}
export function drawLamps(ctx, level) {
  for (const lamp of level.lamps) drawLampPool(ctx, lamp);
  for (const lamp of level.lamps) {
    ctx.fillStyle = lamp.lit ? C.amber : "#3a4a4e";
    ctx.beginPath(); ctx.arc(lamp.x, lamp.y, 4.6, 0, 7); ctx.fill();
    ctx.strokeStyle = "#7a5c28"; ctx.lineWidth = 1.4; ctx.stroke();
    if (!lamp.lit) text(ctx, "E relight? no — snuffed", lamp.x, lamp.y - 10, 8.5, C.faint, SANS, "center");
  }
}
export function drawLoot(ctx, level) {
  for (const item of level.loot) {
    if (item.taken) continue;
    if (item.kind === "glass") {
      ctx.fillStyle = C.cyan;
      ctx.beginPath();
      ctx.moveTo(item.x, item.y - 7); ctx.lineTo(item.x + 5, item.y); ctx.lineTo(item.x, item.y + 7); ctx.lineTo(item.x - 5, item.y);
      ctx.closePath(); ctx.fill();
      text(ctx, `$${item.value}`, item.x, item.y + 18, 9, C.cyan, SANS, "center", "bold");
    } else {
      ctx.fillStyle = "#8a6f3c"; ctx.fillRect(item.x - 9, item.y - 7, 18, 14);
      ctx.strokeStyle = C.brass; ctx.strokeRect(item.x - 8.5, item.y - 6.5, 17, 13);
      ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(item.x, item.y, 3.4, 0, 7); ctx.fill();
      text(ctx, `$${item.value}`, item.x, item.y + 19, 9.5, C.amber, SANS, "center", "bold");
    }
  }
  for (const prize of level.prizes) {
    if (prize.taken) continue;
    ctx.fillStyle = "rgba(224,170,78,0.16)";
    ctx.beginPath(); ctx.arc(prize.x, prize.y, 24, 0, 7); ctx.fill();
    ctx.fillStyle = "#2c2412"; ctx.fillRect(prize.x - 15, prize.y - 12, 30, 24);
    ctx.strokeStyle = C.brass; ctx.lineWidth = 1.6; ctx.strokeRect(prize.x - 14.5, prize.y - 11.5, 29, 23);
    text(ctx, prize.locked ? "🔒" : "✦", prize.x, prize.y + 5, 13, C.amber, SANS, "center");
    text(ctx, prizeLabel(prize), prize.x, prize.y + 28, 9.5, C.amber, SANS, "center", "bold");
  }
}
export function drawBankChest(ctx, game) {
  const ch = game.level.bankChest;
  ctx.fillStyle = "rgba(87,217,141,0.13)";
  ctx.beginPath(); ctx.arc(ch.x + ch.w / 2, ch.y + ch.h / 2, 34, 0, 7); ctx.fill();
  ctx.fillStyle = "#173d28"; ctx.fillRect(ch.x, ch.y, ch.w, ch.h);
  ctx.strokeStyle = C.slack; ctx.lineWidth = 1.8; ctx.strokeRect(ch.x + 0.9, ch.y + 0.9, ch.w - 1.8, ch.h - 1.8);
  ctx.fillStyle = C.slack; ctx.fillRect(ch.x + ch.w / 2 - 5, ch.y + 9, 10, 12);
  text(ctx, "$", ch.x + ch.w / 2, ch.y + 19, 11, "#0d2a1a", SANS, "center", "bold");
  text(ctx, bankChestLabel(game), ch.x + ch.w / 2, ch.y - 8, 10, C.slack, SANS, "center", "bold");
}
export function drawTideGate(ctx, game) {
  const gate = game.level.gate;
  const sealed = gate.sealedFor > 0;
  ctx.fillStyle = sealed ? "rgba(255,90,78,0.20)" : "rgba(87,215,232,0.20)";
  ctx.fillRect(gate.x - 4, gate.y - 4, gate.w + 8, gate.h + 8);
  ctx.fillStyle = sealed ? "#5a201a" : "#14424e";
  ctx.fillRect(gate.x, gate.y, gate.w, gate.h);
  ctx.strokeStyle = sealed ? C.seen : C.cyan; ctx.lineWidth = 2;
  ctx.strokeRect(gate.x + 1, gate.y + 1, gate.w - 2, gate.h - 2);
  for (let y = gate.y + 8; y < gate.y + gate.h; y += 11) {
    ctx.beginPath(); ctx.moveTo(gate.x + 2, y); ctx.lineTo(gate.x + gate.w - 2, y); ctx.stroke();
  }
  const labelX = gate.x > 400 ? gate.x - 8 : gate.x + gate.w + 8;
  const align = gate.x > 400 ? "right" : "left";
  text(ctx, "TIDE GATE", labelX, gate.y + 16, 11, sealed ? C.seen : C.cyan, SANS, align, "bold");
  text(ctx, gateStateLabel(gate, game.prizeTaken), labelX, gate.y + 31, 9.5, C.dim, SANS, align);
}
export function drawSluiceCart(ctx, level) {
  const cart = level.cart; if (!cart) return;
  const r = cart.rect;
  ctx.strokeStyle = "rgba(160,120,70,0.5)"; ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(cart.x0, r.y + r.h + 7); ctx.lineTo(cart.x1 + r.w, r.y + r.h + 7); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.fillRect(r.x + 3, r.y + 5, r.w, r.h);
  ctx.fillStyle = "#3a2f1e"; ctx.fillRect(r.x, r.y, r.w, r.h);
  ctx.strokeStyle = C.brass; ctx.lineWidth = 1.6; ctx.strokeRect(r.x + 0.8, r.y + 0.8, r.w - 1.6, r.h - 1.6);
  ctx.fillStyle = "#24404a"; ctx.fillRect(r.x + 8, r.y + 6, r.w - 16, r.h - 12);
  text(ctx, "CART ROLLS", r.x + r.w / 2, r.y - 6, 9.5, C.amber, SANS, "center", "bold");
  for (const wx of [r.x + 12, r.x + r.w - 12]) {
    ctx.fillStyle = "#14100a"; ctx.beginPath(); ctx.arc(wx, r.y + r.h + 3, 6, 0, 7); ctx.fill();
    ctx.strokeStyle = C.brass; ctx.stroke();
  }
}
