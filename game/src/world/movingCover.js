// The sluice cart: cover that rolls its lane on a schedule. Walk in its lee.
export function makeSluiceCart(x0, x1, y) {
  return { x0, x1, y, t: 0.32, dir: 1, speed: 0.055, rect: { x: x0, y, w: 74, h: 34, kind: "cart" } };
}
export function tickSluiceCart(cart, dt) {
  if (!cart) return;
  cart.t += cart.dir * cart.speed * dt;
  if (cart.t > 1) { cart.t = 1; cart.dir = -1; }
  if (cart.t < 0) { cart.t = 0; cart.dir = 1; }
  cart.rect.x = cart.x0 + (cart.x1 - cart.x0) * cart.t;
  cart.rect.y = cart.y;
}
export const cartLabel = (cart) => (cart && cart.dir > 0 ? "ROLLING →" : "← ROLLING");
