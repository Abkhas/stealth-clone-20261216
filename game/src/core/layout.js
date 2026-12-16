// Screen layout 1024x640: header, playfield + right rail, footer tools.
export const LAYOUT = {
  W: 1024, H: 640,
  header: { x: 6, y: 5, w: 1012, h: 38 },
  field: { x: 6, y: 47, w: 788, h: 508 },
  rail: { x: 800, y: 47, w: 218, h: 508 },
  footer: { x: 6, y: 559, w: 1012, h: 76 },
};
export function toField(game, mouse) {
  return { x: mouse.x - LAYOUT.field.x, y: mouse.y - LAYOUT.field.y };
}
export function inField(p) {
  return p.x >= 0 && p.y >= 0 && p.x <= LAYOUT.field.w && p.y <= LAYOUT.field.h;
}
