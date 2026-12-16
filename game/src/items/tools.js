// Three priced tools in the footer. Using one spends its price from the take,
// so every lure, veil and pick is a small priced decision.
export const TOOLS = [
  { id: "pebble", key: "1", name: "Pebble", price: 25, start: 3,
    line: "Toss it: the clatter draws a keeper." },
  { id: "veil", key: "2", name: "Ink veil", price: 150, start: 1,
    line: "Break a cone: six seconds unread." },
  { id: "pick", key: "3", name: "Brass pick", price: 75, start: 1,
    line: "Open a prize case without the long hold." },
];
export function makeToolBelt() {
  return TOOLS.map((t) => ({ ...t, count: t.start }));
}
export function spendTool(game, tool) {
  if (tool.count <= 0) return false;
  tool.count -= 1;
  game.toolSpend += tool.price;
  return true;
}
export function toolById(game, id) { return game.tools.find((t) => t.id === id); }
