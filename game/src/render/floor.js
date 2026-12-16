// Floor: wet slate checker, water channels, grates, rush mats, room plates.
import { C, text, SANS } from "../hud/theme.js";
import { roomPlatePos } from "../world/rooms.js";
import { makeRng } from "../core/rng.js";

export function drawFloor(ctx, level) {
  const tile = 26;
  for (let y = 0; y < 508 / tile; y++) {
    for (let x = 0; x < 788 / tile; x++) {
      ctx.fillStyle = (x + y) % 2 ? C.floorA : C.floorB;
      ctx.fillRect(x * tile, y * tile, tile, tile);
    }
  }
  // seeded wet sheen speckles
  const rng = makeRng(level.cfg.seed * 7 + 13);
  ctx.fillStyle = "rgba(120,180,190,0.10)";
  for (let i = 0; i < 260; i++) ctx.fillRect(rng() * 788, rng() * 508, 2.4, 1.2);
  // water channels
  for (const ch of level.channels) {
    ctx.fillStyle = "#0d3038"; ctx.fillRect(ch.x, ch.y, ch.w, ch.h);
    ctx.fillStyle = "rgba(87,215,232,0.20)";
    for (let i = 0; i < 22; i++) {
      const px = ch.x + ((i * 67) % Math.max(1, ch.w - 18));
      const py = ch.y + ((i * 29) % Math.max(1, ch.h - 3));
      ctx.fillRect(px, py, 14, 1.6);
    }
  }
  // rush mats (quiet)
  for (const m of level.mats) {
    ctx.fillStyle = "rgba(45,74,52,0.55)"; ctx.fillRect(m.x, m.y, m.w, m.h);
    ctx.strokeStyle = "rgba(113,131,85,0.6)"; ctx.strokeRect(m.x + 0.5, m.y + 0.5, m.w - 1, m.h - 1);
    ctx.strokeStyle = "rgba(113,131,85,0.35)";
    for (let x = m.x + 8; x < m.x + m.w; x += 12) {
      ctx.beginPath(); ctx.moveTo(x, m.y + 3); ctx.lineTo(x, m.y + m.h - 3); ctx.stroke();
    }
  }
  // iron grates (clatter)
  for (const g of level.grates) {
    ctx.fillStyle = "#2e2118"; ctx.fillRect(g.x, g.y, g.w, g.h);
    ctx.strokeStyle = "#6e5230"; ctx.strokeRect(g.x + 0.5, g.y + 0.5, g.w - 1, g.h - 1);
    ctx.strokeStyle = "rgba(160,120,70,0.55)";
    for (let x = g.x + 7; x < g.x + g.w; x += 11) {
      ctx.beginPath(); ctx.moveTo(x, g.y + 2); ctx.lineTo(x, g.y + g.h - 2); ctx.stroke();
    }
  }
  // room name plates
  for (const room of level.rooms) {
    const p = roomPlatePos(room);
    ctx.font = `bold 10px ${SANS}`;
    const w = ctx.measureText(room.name).width + 16;
    ctx.fillStyle = "rgba(7,19,24,0.82)"; ctx.fillRect(p.x - w / 2, p.y - 11, w, 16);
    ctx.strokeStyle = "rgba(224,170,78,0.45)"; ctx.strokeRect(p.x - w / 2 + 0.5, p.y - 10.5, w - 1, 15);
    text(ctx, room.name, p.x, p.y + 1, 10, "#d8c98a", SANS, "center", "bold");
  }
}
export function drawWalls(ctx, level) {
  for (const w of level.walls) {
    ctx.fillStyle = "#1c3138"; ctx.fillRect(w.x, w.y, w.w, w.h);
    ctx.fillStyle = "#33525c";
    if (w.w >= w.h) ctx.fillRect(w.x, w.y, w.w, 2.4); else ctx.fillRect(w.x, w.y, 2.4, w.h);
    ctx.strokeStyle = "rgba(0,0,0,0.5)"; ctx.strokeRect(w.x + 0.5, w.y + 0.5, w.w - 1, w.h - 1);
  }
}
