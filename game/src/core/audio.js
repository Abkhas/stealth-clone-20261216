// Tiny WebAudio cues: pump thump, pebble clatter, bell, bank clink. No assets.
let ctx = null;
function ensureAudio() {
  if (!ctx && typeof window !== "undefined" && window.AudioContext) ctx = new window.AudioContext();
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}
export function playTone(freq, dur, gain, type = "sine") {
  const ac = ensureAudio(); if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
  o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + dur);
}
export const sfxClatter = () => { playTone(1900, 0.07, 0.05, "square"); playTone(1250, 0.1, 0.04, "square"); };
export const sfxBank = () => { playTone(880, 0.12, 0.06); playTone(1320, 0.18, 0.05); };
export const sfxBell = () => playTone(523, 0.7, 0.07);
export const sfxSeen = () => playTone(220, 0.35, 0.09, "sawtooth");
export const sfxPump = () => playTone(72, 0.22, 0.08, "triangle");
