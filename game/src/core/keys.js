// Keyboard state: held keys for movement, pressed edges for tools and menus.
export function makeKeys() {
  const held = new Set();
  const pressed = new Set();
  window.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (!held.has(k)) pressed.add(k);
    held.add(k);
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) e.preventDefault();
  });
  window.addEventListener("keyup", (e) => held.delete(e.key.toLowerCase()));
  window.addEventListener("blur", () => held.clear());
  return {
    held: (k) => held.has(k),
    axis() {
      let x = 0, y = 0;
      if (held.has("a") || held.has("arrowleft")) x -= 1;
      if (held.has("d") || held.has("arrowright")) x += 1;
      if (held.has("w") || held.has("arrowup")) y -= 1;
      if (held.has("s") || held.has("arrowdown")) y += 1;
      const m = Math.hypot(x, y) || 1;
      return { x: x / m, y: y / m, moving: x !== 0 || y !== 0 };
    },
    sneak: () => held.has("shift"),
    interact: () => held.has("e"),
    takePressed() { const p = new Set(pressed); pressed.clear(); return p; },
  };
}
