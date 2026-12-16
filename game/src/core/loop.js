// Render loop glue: fixed-step simulation, one draw per animation frame.
import { makeClock, advanceClock } from "./clock.js";
export function runLoop(stepFn, drawFn) {
  const clock = makeClock();
  const frame = (now) => {
    advanceClock(clock, now, stepFn);
    drawFn();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  return clock;
}
