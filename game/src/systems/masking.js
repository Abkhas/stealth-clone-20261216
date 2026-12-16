// Masking: the sluice pumps beat on a rhythm; while they roar, steps vanish.
// The rail shows the beat timer and a MASKS window you can plan a crossing on.
export function makeMasking(period = 4.6, window = 1.5) {
  return { period, window, t: 1.1, active: false, label: "Pump beat" };
}
export function tickMasking(masking, dt) {
  masking.t += dt;
  if (masking.t >= masking.period) masking.t -= masking.period;
  masking.active = masking.t < masking.window;
  return masking;
}
export function maskingReadout(masking) {
  if (masking.active) return { text: `MASKS ${(masking.window - masking.t).toFixed(1)}s`, hot: true };
  return { text: `beats ${(masking.period - masking.t).toFixed(1)}s`, hot: false };
}
export function maskingPhase(masking) { return masking.t / masking.period; }
