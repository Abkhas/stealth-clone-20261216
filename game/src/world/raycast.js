// Raycast against wall/cover rectangles: vision cones stop at masonry.
export function rayRectHit(ox, oy, dx, dy, r) {
  let tmin = 0, tmax = Infinity;
  if (Math.abs(dx) < 1e-9) { if (ox < r.x || ox > r.x + r.w) return Infinity; }
  else {
    let t1 = (r.x - ox) / dx, t2 = (r.x + r.w - ox) / dx;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
    if (tmin > tmax) return Infinity;
  }
  if (Math.abs(dy) < 1e-9) { if (oy < r.y || oy > r.y + r.h) return Infinity; }
  else {
    let t1 = (r.y - oy) / dy, t2 = (r.y + r.h - oy) / dy;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
    if (tmin > tmax) return Infinity;
  }
  return tmin;
}
export function castRay(ox, oy, angle, maxDist, blockers) {
  const dx = Math.cos(angle), dy = Math.sin(angle);
  let best = maxDist;
  for (const r of blockers) {
    const t = rayRectHit(ox, oy, dx, dy, r);
    if (t > 0.5 && t < best) best = t;
  }
  return { x: ox + dx * best, y: oy + dy * best, dist: best };
}
export function conePolygon(x, y, angle, halfAngle, range, blockers, rays = 34) {
  const pts = [{ x, y }];
  for (let i = 0; i <= rays; i++) {
    const a = angle - halfAngle + (2 * halfAngle * i) / rays;
    pts.push(castRay(x, y, a, range, blockers));
  }
  return pts;
}
export function hasLineOfSight(ax, ay, bx, by, blockers) {
  const d = Math.hypot(bx - ax, by - ay);
  if (d < 1) return true;
  const hit = castRay(ax, ay, Math.atan2(by - ay, bx - ax), d, blockers);
  return hit.dist >= d - 2;
}
