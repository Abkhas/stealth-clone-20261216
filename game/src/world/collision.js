// Circle-vs-rectangle collision for the player, keepers and the sluice cart.
export function circleHitsRect(x, y, radius, r) {
  const cx = Math.max(r.x, Math.min(x, r.x + r.w));
  const cy = Math.max(r.y, Math.min(y, r.y + r.h));
  return (x - cx) ** 2 + (y - cy) ** 2 < radius * radius;
}
export function moveWithCollision(body, dx, dy, radius, solids, bounds) {
  let nx = body.x + dx;
  if (!solids.some((r) => circleHitsRect(nx, body.y, radius, r))) body.x = nx;
  let ny = body.y + dy;
  if (!solids.some((r) => circleHitsRect(body.x, ny, radius, r))) body.y = ny;
  body.x = Math.max(bounds.x + radius, Math.min(bounds.x + bounds.w - radius, body.x));
  body.y = Math.max(bounds.y + radius, Math.min(bounds.y + bounds.h - radius, body.y));
  return body;
}
export function pointInRect(x, y, r) { return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h; }
export function pointInAny(x, y, rects) { return rects.some((r) => pointInRect(x, y, r)); }
