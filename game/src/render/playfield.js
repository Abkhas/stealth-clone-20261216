// Playfield composition: floor, shadow, patrols, cones, props, actors, fx.
import { LAYOUT } from "../core/layout.js";
import { drawFloor, drawWalls } from "./floor.js";
import { drawCover, drawLamps, drawLoot, drawBankChest, drawTideGate, drawSluiceCart } from "./props.js";
import { drawPatrolRoute, drawKeeper, drawTender, drawPlayer } from "./actors.js";
import { drawKeeperCone } from "../fx/cones.js";
import { drawShadowZones } from "../fx/shadows.js";
import { drawNoiseRing, drawClatterRing, drawPumpBeat } from "../fx/ripples.js";
import { drawParticles } from "../fx/particles.js";
import { drawFloaters } from "../fx/floaters.js";
import { drawVignette } from "../fx/vignette.js";
import { drawHoldRing } from "../hud/meters.js";
import { C, text, SANS } from "../hud/theme.js";

export function drawPlayfield(ctx, game) {
  const f = LAYOUT.field;
  ctx.save();
  ctx.translate(f.x, f.y);
  ctx.beginPath(); ctx.rect(0, 0, f.w, f.h); ctx.clip();
  drawFloor(ctx, game.level);
  drawShadowZones(ctx, game.level);
  for (const keeper of game.level.keepers) drawPatrolRoute(ctx, keeper);
  drawLamps(ctx, game.level);
  for (const keeper of game.level.keepers) drawKeeperCone(ctx, keeper, game.level);
  drawCover(ctx, game.level);
  drawSluiceCart(ctx, game.level);
  drawLoot(ctx, game.level);
  drawBankChest(ctx, game);
  drawTideGate(ctx, game);
  drawWalls(ctx, game.level);
  drawNoiseRing(ctx, game);
  drawPumpBeat(ctx, game);
  for (const th of game.throwables) {
    if (th.landed) drawClatterRing(ctx, th);
    else {
      ctx.fillStyle = "#cbb98a";
      ctx.beginPath(); ctx.arc(th.x, th.y - Math.sin(th.t * Math.PI) * 16, 3.6, 0, 7); ctx.fill();
      ctx.strokeStyle = "rgba(203,185,138,0.5)"; ctx.setLineDash([2, 4]);
      ctx.beginPath(); ctx.moveTo(th.fromX, th.fromY); ctx.lineTo(th.toX, th.toY); ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  drawTender(ctx, game.level.tender);
  for (const keeper of game.level.keepers) drawKeeper(ctx, keeper);
  drawPlayer(ctx, game);
  if (game.player.holdProgress > 0 && game.player.holdTarget) {
    drawHoldRing(ctx, game.player.x, game.player.y, game.player.holdProgress, game.player.holdTarget);
  }
  // aim reticle for the pebble
  if (game.activeTool === "pebble" && game.aim && game.mode === "play") {
    ctx.strokeStyle = "rgba(242,201,107,0.8)"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(game.aim.x, game.aim.y, 9, 0, 7); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(game.aim.x - 13, game.aim.y); ctx.lineTo(game.aim.x - 4, game.aim.y);
    ctx.moveTo(game.aim.x + 4, game.aim.y); ctx.lineTo(game.aim.x + 13, game.aim.y);
    ctx.stroke();
  }
  drawParticles(ctx, game);
  drawFloaters(ctx, game);
  drawVignette(ctx, game);
  ctx.restore();
  ctx.strokeStyle = C.panelEdge; ctx.lineWidth = 1;
  ctx.strokeRect(f.x + 0.5, f.y + 0.5, f.w - 1, f.h - 1);
  if (game.mode === "paused") {
    ctx.fillStyle = "rgba(4,10,13,0.66)"; ctx.fillRect(f.x, f.y, f.w, f.h);
    text(ctx, "PAUSED", f.x + f.w / 2, f.y + 240, 34, C.ink, undefined, "center", "bold");
    text(ctx, "P / Esc resume · R restart round · L rounds", f.x + f.w / 2, f.y + 272, 13, C.dim, SANS, "center");
  }
  if (game.mode === "roundEnd") {
    ctx.fillStyle = "rgba(4,10,13,0.72)"; ctx.fillRect(f.x, f.y, f.w, f.h);
    const s = game.lastScore;
    text(ctx, game.round >= 7 ? "THE TIDE TURNS — CAMPAIGN DONE" : "OUT BY THE TIDE GATE", f.x + f.w / 2, f.y + 190, 26, C.slack, undefined, "center", "bold");
    const lines = [
      `Banked safe $${s.banked} · carried payout $${s.carried} · tools −$${s.tools}`,
      `Par bonus $${s.parBonus} · alarm −$${s.alarmPenalty}${s.ghost ? ` · ghost +$${s.ghost}` : ""}`,
      `Round take $${s.total} · campaign $${game.campaignTotal}`,
      game.round >= 7 ? game.campaignGrade : "ENTER next round · L rounds",
    ];
    lines.forEach((line, i) => text(ctx, line, f.x + f.w / 2, f.y + 232 + i * 30, 15, i === 2 ? C.amber : C.ink, SANS, "center", i === 2 ? "bold" : ""));
  }
}
