// Meters: alarm segments, footfall bar, suspicion ticks, hold progress.
import { C, text } from "./theme.js";
import { alarmSegments } from "../systems/alarm.js";
export function drawAlarmMeter(ctx, x, y, alarm) {
  const segs = alarmSegments(alarm);
  segs.forEach((on, i) => {
    ctx.fillStyle = on ? (alarm >= 45 ? C.seen : "#a8d94e") : "#1d343b";
    ctx.fillRect(x + i * 13, y, 10, 13);
  });
}
export function drawBar(ctx, x, y, w, frac, color) {
  ctx.fillStyle = "#16282e"; ctx.fillRect(x, y, w, 5);
  ctx.fillStyle = color; ctx.fillRect(x, y, Math.max(0, Math.min(1, frac)) * w, 5);
}
export function drawHoldRing(ctx, x, y, frac, label) {
  ctx.strokeStyle = C.slack; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, 17, -Math.PI / 2, -Math.PI / 2 + frac * Math.PI * 2); ctx.stroke();
  if (label) text(ctx, label, x, y - 24, 10, C.slack, undefined, "center", "bold");
}
export function suspicionColor(pct) {
  if (pct >= 70) return C.seen;
  if (pct >= 35) return C.amber;
  if (pct >= 18) return "#d8c98a";
  return C.faint;
}
