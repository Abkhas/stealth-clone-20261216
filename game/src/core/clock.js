// Fixed-step clock: simulation ticks at 60Hz however the display refreshes.
export function makeClock() {
  return { acc: 0, last: 0, elapsed: 0, tick: 0 };
}
export function advanceClock(clock, nowMs, stepFn) {
  if (!clock.last) clock.last = nowMs;
  let frame = Math.min(0.1, (nowMs - clock.last) / 1000);
  clock.last = nowMs;
  clock.acc += frame;
  const step = 1 / 60;
  let guard = 0;
  while (clock.acc >= step && guard < 6) {
    stepFn(step);
    clock.acc -= step;
    clock.elapsed += step;
    clock.tick += 1;
    guard += 1;
  }
  if (guard >= 6) clock.acc = 0;
}
