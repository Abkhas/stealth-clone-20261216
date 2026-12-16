// Patrol routes: dotted loops with numbered waypoints a player can learn.
import { dist, angleTo, turnToward } from "../core/math2.js";
export function makePatrol(points, speed = 44) {
  return { points, index: 0, speed, pause: 0, dir: 1 };
}
export function patrolTarget(patrol) { return patrol.points[patrol.index % patrol.points.length]; }
export function stepPatrol(keeper, dt, speedScale = 1) {
  const p = keeper.patrol;
  if (p.pause > 0) { p.pause -= dt; return false; }
  const t = patrolTarget(p);
  const d = dist(keeper.x, keeper.y, t[0], t[1]);
  if (d < 6) {
    p.index = (p.index + p.dir + p.points.length) % p.points.length;
    p.pause = 0.9;
    return true;
  }
  const a = angleTo(keeper.x, keeper.y, t[0], t[1]);
  keeper.angle = turnToward(keeper.angle, a, dt * 2.6);
  const v = p.speed * speedScale * dt;
  keeper.x += Math.cos(keeper.angle) * Math.min(v, d);
  keeper.y += Math.sin(keeper.angle) * Math.min(v, d);
  return false;
}
export function reversePatrol(keeper) { keeper.patrol.dir *= -1; }
