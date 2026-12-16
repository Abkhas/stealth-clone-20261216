// Masonry walls with door gaps: the skeleton every cone is raycast against.
export function wall(x, y, w, h) { return { x, y, w, h, kind: "wall" }; }
export function vWallWithGaps(x, y0, y1, gaps, t = 10) {
  const segs = []; let cur = y0;
  for (const [g0, g1] of gaps.slice().sort((a, b) => a[0] - b[0])) {
    if (g0 > cur) segs.push(wall(x, cur, t, g0 - cur));
    cur = Math.max(cur, g1);
  }
  if (cur < y1) segs.push(wall(x, cur, t, y1 - cur));
  return segs;
}
export function hWallWithGaps(y, x0, x1, gaps, t = 10) {
  const segs = []; let cur = x0;
  for (const [g0, g1] of gaps.slice().sort((a, b) => a[0] - b[0])) {
    if (g0 > cur) segs.push(wall(cur, y, g0 - cur, t));
    cur = Math.max(cur, g1);
  }
  if (cur < x1) segs.push(wall(cur, y, x1 - cur, t));
  return segs;
}
export function perimeter(w, h, t = 10) {
  return [wall(0, 0, w, t), wall(0, h - t, w, t), wall(0, 0, t, h), wall(w - t, 0, t, h)];
}
