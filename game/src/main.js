// LOWWATER — top-down stealth in a tidal lock house at night.
// Boot, tool actions, mode switches and the draw order live here; every
// system (detection, noise, bank-vs-carry, masking) is its own module.
import { makeGame, startRound } from "./core/state.js";
import { tickSimulation } from "./core/simulation.js";
import { makeInput } from "./core/input.js";
import { runLoop } from "./core/loop.js";
import { loadSave, recordRound } from "./core/save.js";
import { drawHeader } from "./hud/header.js";
import { drawRail } from "./hud/rail.js";
import { drawFooter } from "./hud/footer.js";
import { drawTitleScreen } from "./hud/titleScreen.js";
import { drawPlayfield } from "./render/playfield.js";
import { C } from "./hud/theme.js";
import { spendTool, toolById } from "./items/tools.js";
import { makeThrowable, aimPoint } from "./items/throwables.js";
import { useInkVeil } from "./items/inkVeil.js";
import { useBrassPick, pickableNear } from "./items/brassPick.js";
import { shotGame, shotFromUrl } from "./shots.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const input = makeInput(canvas);
const save = loadSave();
const shot = shotFromUrl();
let game = shot ? shotGame(shot) : makeGame(1);
if (!shot) game.message = "ENTER start · WASD walk · Shift sneak · bank safe or carry for the multiplier.";

function useVeil() {
  const tool = toolById(game, "veil");
  game.activeTool = "veil";
  if (spendTool(game, tool)) {
    useInkVeil(game);
    game.message = "Ink veil −$150: cones read you at a crawl for six seconds.";
  } else game.message = "No ink veil left. The footer price is what it would cost.";
}
function usePick() {
  const tool = toolById(game, "pick");
  game.activeTool = "pick";
  if (!pickableNear(game)) {
    game.message = "Brass pick −$75: stand by a locked prize case, then press 3.";
    return;
  }
  if (spendTool(game, tool) && useBrassPick(game)) {
    game.message = "Case picked −$75. Hold E to lift the prize into your carry.";
  }
}
function tossPebble(click) {
  const tool = toolById(game, "pebble");
  if (!spendTool(game, tool)) {
    game.message = "No pebbles left. A keeper's round is still learnable without one.";
    return;
  }
  const aim = aimPoint(game, click);
  game.throwables.push(makeThrowable(game.player.x, game.player.y, aim.x, aim.y));
  game.message = "Pebble tossed −$25: the clatter draws a keeper to where it lands.";
}
function handlePressed() {
  const pressed = input.keys.takePressed();
  if (game.frozen) return;
  for (const key of pressed) {
    if (key === "enter") {
      if (game.mode === "title") { game = startRound(game, 1); }
      else if (game.mode === "roundEnd") {
        recordRound(save, game.round, game.campaignTotal);
        game = game.round >= 7 ? makeGame(1) : startRound(game, game.round + 1);
      }
    } else if (key === "l") {
      const total = game.campaignTotal;
      game = makeGame(1); game.campaignTotal = total; game.mode = "title";
    } else if (key === "p" || key === "escape") {
      if (game.mode === "play") game.mode = "paused";
      else if (game.mode === "paused") game.mode = "play";
    } else if (key === "r" && (game.mode === "play" || game.mode === "paused")) {
      game = startRound(game, game.round);
    } else if (game.mode === "play" && key === "1") {
      game.activeTool = "pebble";
      game.message = "Pebble −$25: click to toss, the clatter draws a keeper.";
    } else if (game.mode === "play" && key === "2") useVeil();
    else if (game.mode === "play" && key === "3") usePick();
  }
  const click = input.takeClickInField();
  if (click && game.mode === "play" && !game.frozen) {
    if (game.activeTool === "pebble") tossPebble(click);
    else if (game.activeTool === "veil") useVeil();
    else usePick();
  }
}
function draw() {
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, 1024, 640);
  if (game.mode === "title") { drawTitleScreen(ctx, game); return; }
  drawHeader(ctx, game);
  drawPlayfield(ctx, game);
  drawRail(ctx, game);
  drawFooter(ctx, game);
}
runLoop((dt) => {
  handlePressed();
  game.aim = input.aimInField();
  if (!game.frozen) tickSimulation(game, dt, input.snapshot());
}, draw);
