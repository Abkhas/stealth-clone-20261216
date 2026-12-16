// Input facade: keyboard + mouse merged into one per-tick snapshot.
import { makeKeys } from "./keys.js";
import { makeMouse } from "./mouse.js";
import { toField, inField } from "./layout.js";
export function makeInput(canvas) {
  const keys = makeKeys();
  const mouse = makeMouse(canvas);
  return {
    keys, mouse,
    snapshot() {
      return { axis: keys.axis(), sneak: keys.sneak(), interact: keys.interact() };
    },
    aimInField() {
      const p = toField(null, mouse);
      return inField(p) ? p : null;
    },
    takeClickInField() {
      const click = mouse.takeClick();
      if (!click) return null;
      const p = toField(null, click);
      return inField(p) ? p : null;
    },
  };
}
