// Throwables: a pebble arcs to the aim point and clatters where it lands.
export function makeThrowable(fromX, fromY, toX, toY) {
  return { x: fromX, y: fromY, fromX, fromY, toX, toY, t: 0, dur: 0.42, landed: false, ringFor: 0 };
}
export function tickThrowables(game, dt, onLand) {
  for (const th of game.throwables) {
    if (!th.landed) {
      th.t += dt / th.dur;
      if (th.t >= 1) {
        th.t = 1; th.landed = true; th.ringFor = 1.6;
        th.x = th.toX; th.y = th.toY;
        onLand(th);
      } else {
        th.x = th.fromX + (th.toX - th.fromX) * th.t;
        th.y = th.fromY + (th.toY - th.fromY) * th.t;
      }
    } else if (th.ringFor > 0) th.ringFor -= dt;
  }
  game.throwables = game.throwables.filter((th) => !th.landed || th.ringFor > 0);
}
export function aimPoint(game, mouse) {
  // Mouse is in canvas space; the playfield origin is subtracted by the caller.
  const dx = mouse.x - game.player.x, dy = mouse.y - game.player.y;
  const d = Math.hypot(dx, dy), max = 260;
  const s = d > max ? max / d : 1;
  return { x: game.player.x + dx * s, y: game.player.y + dy * s };
}
