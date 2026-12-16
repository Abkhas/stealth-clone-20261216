// Title / campaign screen: giant name, three-verb tagline, the night's
// rounds with kind + par, the hands (controls), footer counts.
import { C, panel, text, capsLabel, SERIF, SANS } from "./theme.js";
import { CAMPAIGN, campaignCountsLine } from "../levels/campaign.js";
import { fmtPar } from "../core/math2.js";

export function drawTitleScreen(ctx, game) {
  ctx.fillStyle = "#061116"; ctx.fillRect(0, 0, 1024, 640);
  // faint floor plan behind the title
  ctx.strokeStyle = "rgba(77,122,134,0.20)"; ctx.lineWidth = 2;
  for (const r of [[70, 90, 260, 170], [360, 90, 300, 170], [690, 90, 264, 170],
                   [70, 420, 260, 150], [360, 420, 300, 150], [690, 420, 264, 150]]) {
    ctx.strokeRect(r[0], r[1], r[2], r[3]);
  }
  ctx.fillStyle = "rgba(242,201,107,0.10)";
  ctx.beginPath(); ctx.moveTo(512, 300); ctx.lineTo(760, 210); ctx.lineTo(760, 390); ctx.closePath(); ctx.fill();
  text(ctx, "A  N I G H T  I N  T H E  T I D A L  L O C K  H O U S E", 512, 78, 13, C.dim, SERIF, "center", "bold");
  const grad = ctx.createLinearGradient(0, 100, 0, 190);
  grad.addColorStop(0, "#f7e3ae"); grad.addColorStop(0.55, "#e0aa4e"); grad.addColorStop(1, "#9a6f2c");
  ctx.fillStyle = grad; ctx.font = `bold 92px ${SERIF}`; ctx.textAlign = "center";
  ctx.fillText("LOWWATER", 512, 182);
  text(ctx, "Read the gauges. Bank the brass. Mind the tide bell.", 512, 222, 17, C.ink, SERIF, "center", "italic");
  text(ctx, "Carry it instead and the take multiplies — so does the alarm.", 512, 246, 13.5, C.amber, SERIF, "center", "italic");
  // rounds panel
  panel(ctx, 196, 272, 360, 252);
  capsLabel(ctx, "⚓ THE NIGHT'S ROUNDS", 214, 296);
  CAMPAIGN.forEach((cfg, i) => {
    const ry = 322 + i * 28;
    ctx.fillStyle = "#17333b"; ctx.beginPath(); ctx.arc(226, ry - 5, 10, 0, 7); ctx.fill();
    ctx.strokeStyle = C.brass; ctx.lineWidth = 1; ctx.stroke();
    text(ctx, String(cfg.n), 226, ry, 11, C.amber, SERIF, "center", "bold");
    text(ctx, cfg.name, 246, ry, 14.5, C.ink, SERIF, "left", "bold");
    text(ctx, `${cfg.kind} · par ${fmtPar(cfg.par)}`, 540, ry, 11, cfg.kind === "HEIST" ? "#e0a08a" : C.dim, SANS, "right");
  });
  // controls panel
  panel(ctx, 572, 272, 256, 252);
  capsLabel(ctx, "✋ THE HANDS", 590, 296);
  const hands = [
    ["WASD / arrows", "move"], ["Shift", "sneak: slow, quiet steps"],
    ["E", "take · bank · pinch lamp"], ["1 2 3", "pebble · ink veil · brass pick"],
    ["Mouse + click", "aim and toss"], ["P / Esc · R", "pause · restart"],
    ["BANK", "safe at face value"], ["CARRY", "×1.25/item · drop if caught"],
  ];
  hands.forEach(([key, what], i) => {
    const ry = 322 + i * 26;
    ctx.strokeStyle = C.panelEdge; ctx.strokeRect(589.5, ry - 14.5, 84, 19);
    text(ctx, key, 594, ry, 10, C.amber, SANS, "left", "bold");
    text(ctx, what, 682, ry, 11, C.ink);
  });
  text(ctx, "ENTER  start", 430, 566, 16, C.slack, SERIF, "center", "bold");
  text(ctx, "L  rounds", 590, 566, 16, C.slack, SERIF, "center", "bold");
  text(ctx, campaignCountsLine(), 512, 600, 12.5, C.dim, SERIF, "center", "italic");
}
