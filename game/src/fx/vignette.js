// Vignette and alarm edge-glow: the frame itself tells you the alarm state.
export function drawVignette(ctx, game) {
  const grad = ctx.createRadialGradient(394, 254, 240, 394, 254, 560);
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(1, "rgba(0,0,0,0.42)");
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 788, 508);
  if (game.alarmFlash > 0 || game.alarm >= 60) {
    const a = Math.max(game.alarmFlash * 0.35, game.alarm >= 60 ? 0.16 : 0);
    ctx.strokeStyle = `rgba(255,90,78,${a})`; ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 782, 502);
  }
  if (game.player.caughtFlash > 0) {
    ctx.fillStyle = `rgba(255,60,40,${game.player.caughtFlash * 0.18})`;
    ctx.fillRect(0, 0, 788, 508);
  }
}
