// Keeper speech: every suspicion change says its cause out loud.
export const SPEECH = {
  heard: ["Who's on the grates?", "That step was not water.", "Feet. Somewhere close."],
  glimpsed: ["Who's by the gauges?", "A shape — hold still.", "Lantern caught something."],
  hunting: ["Come out of the tanks.", "I know this floor. Show yourself.", "No use hiding now."],
  lost: ["...only the pumps.", "Gone. Or never there.", "Slack water plays tricks."],
  lure: ["What clattered over there?", "Brass on slate. Who threw that?"],
  bell: ["Bell. Rounds change.", "Tide bell — swap the lanes."],
};
export function say(keeper, line, seconds = 2.6) {
  keeper.speech = line;
  keeper.speechFor = seconds;
}
export function tickSpeech(keepers, dt) {
  for (const k of keepers) if (k.speechFor > 0) k.speechFor = Math.max(0, k.speechFor - dt);
}
export function speechFor(kind, seed) {
  const lines = SPEECH[kind] || SPEECH.lost;
  return lines[Math.abs(seed) % lines.length];
}
