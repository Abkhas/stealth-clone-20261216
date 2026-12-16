// Particles: bank clink sparks, veil ink, caught flash motes. Deterministic
// enough for screenshots because shot states seed them explicitly.
export function spawnParticles(game, x, y, color, n = 14, speed = 60) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (game.particleSeed = (game.particleSeed || 0) + 0.37);
    game.particles.push({
      x, y, vx: Math.cos(a) * speed * (0.4 + (i % 5) / 6), vy: Math.sin(a) * speed * 0.6 - 18,
      life: 0.7, maxLife: 0.7, color,
    });
  }
}
export function tickParticles(game, dt) {
  for (const p of game.particles) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 130 * dt; p.life -= dt;
  }
  game.particles = game.particles.filter((p) => p.life > 0);
}
export function drawParticles(ctx, game) {
  for (const p of game.particles) {
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - 1.6, p.y - 1.6, 3.2, 3.2);
  }
  ctx.globalAlpha = 1;
}
