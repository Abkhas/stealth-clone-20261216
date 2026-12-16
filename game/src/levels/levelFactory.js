// Level factory: builds a playable lock-house floor from a round config.
// Three layout grammars (open, mirrored, tight) share named rooms, patrol
// loops, lamp pools, grates, cover, loot, a bank chest and the tide gate.
import { makeRng } from "../core/rng.js";
import { perimeter, vWallWithGaps, hWallWithGaps } from "../world/walls.js";
import { makeRoom } from "../world/rooms.js";
import { makeCover } from "../world/cover.js";
import { makeLamp } from "../world/lamps.js";
import { makeTideGate } from "../world/doors.js";
import { makeBankChest } from "../world/bankChest.js";
import { makeSluiceCart } from "../world/movingCover.js";
import { makeKeeper } from "../actors/keeper.js";
import { makeLampTender } from "../actors/lampTender.js";
import { makeLoot, makePrize } from "../systems/loot.js";

export const FIELD = { x: 0, y: 0, w: 788, h: 508 };

const ROUTES = [
  [[84, 72], [212, 72], [212, 140], [84, 140]],
  [[322, 72], [468, 72], [468, 140], [322, 140]],
  [[582, 72], [718, 72], [718, 140], [582, 140]],
  [[322, 222], [468, 222], [468, 298], [322, 298]],
  [[84, 392], [212, 392], [212, 458], [84, 458]],
  [[582, 392], [718, 392], [718, 458], [582, 458]],
  [[322, 392], [468, 392], [468, 458], [322, 458]],
];
const COVERS = [
  [92, 84, 64, 34, "tank"], [332, 84, 70, 32, "cabinet"], [612, 84, 66, 34, "tank"],
  [122, 232, 58, 40, "bales"], [424, 232, 64, 36, "tank"], [642, 236, 70, 34, "cabinet"],
  [92, 412, 66, 34, "cabinet"], [352, 420, 64, 36, "bales"], [612, 412, 70, 34, "tank"],
  [196, 118, 44, 30, "crate"], [472, 118, 44, 30, "crate"], [238, 428, 44, 30, "crate"],
  [556, 300, 48, 32, "bales"], [150, 300, 48, 32, "crate"],
];
const LAMPS = [[140, 58], [395, 52], [655, 58], [140, 456], [395, 462], [655, 456], [395, 254]];
const BRASS = [
  [112, 132, 45, "brass gauge"], [362, 126, 60, "chart tube"], [682, 132, 75, "valve wheel"],
  [152, 302, 50, "copper coil"], [452, 304, 65, "tide weights"], [702, 322, 80, "seal press"],
];
const GLASS = [[58, 56], [732, 56], [58, 462], [732, 462]];

function mirrorRect(r) { return { ...r, x: FIELD.w - r.x - r.w }; }
function mirrorPoint([x, y]) { return [FIELD.w - x, y]; }

export function buildLevel(cfg) {
  const rng = makeRng(cfg.seed);
  const mirror = cfg.layout === 1;
  const tight = cfg.layout === 2;
  const walls = [
    ...perimeter(FIELD.w, FIELD.h),
    ...vWallWithGaps(260, 10, 498, tight ? [[150, 206], [330, 386]] : [[192, 252], [362, 422]]),
    ...vWallWithGaps(520, 10, 498, tight ? [[220, 276], [400, 456]] : [[82, 142], [302, 362]]),
    ...hWallWithGaps(170, 10, 778, tight ? [[180, 238], [540, 598]] : [[122, 182], [602, 662]]),
    ...hWallWithGaps(328, 10, 778, tight ? [[90, 148], [430, 488]] : [[332, 392], [662, 722]]),
  ];
  const roomBoxes = [
    [10, 10, 250, 160], [270, 10, 250, 160], [530, 10, 248, 160],
    [10, 338, 250, 160], [270, 338, 250, 160], [530, 338, 248, 160],
  ];
  let rooms = cfg.rooms.map((name, i) => makeRoom(name, ...roomBoxes[i]));
  let covers = COVERS.map(([x, y, w, h, kind]) => makeCover(x, y, w, h, kind));
  let lamps = LAMPS.map(([x, y]) => makeLamp(x, y, 88));
  let grates = [
    { x: 262, y: 240, w: 256, h: 26 }, { x: 522, y: 122, w: 256, h: 24 },
    { x: 12, y: 370, w: 246, h: 24 }, { x: 262, y: 428, w: 256, h: 22 },
  ];
  let mats = [{ x: 28, y: 186, w: 204, h: 58 }, { x: 556, y: 186, w: 204, h: 58 }];
  let shadowZones = [
    { x: 10, y: 10, w: 118, h: 66 }, { x: 660, y: 432, w: 118, h: 66 },
    { x: 10, y: 432, w: 108, h: 66 }, { x: 530, y: 180, w: 96, h: 54 },
  ];
  let loot = BRASS.slice(0, cfg.lootCount).map(([x, y, v, name]) => makeLoot(x, y, v, name, "brass"));
  loot = loot.concat(GLASS.slice(0, cfg.glassCount).map(([x, y]) => makeLoot(x, y, 35, "tide-glass", "glass")));
  let prizes = [makePrize(tight ? 395 : 656, tight ? 96 : 254, cfg.prizeValue, cfg.prizeName)];
  let bankChest = makeBankChest(34, 248);
  let gate = makeTideGate(FIELD.w - 22, 227);
  gate.needsPrize = cfg.kind === "HEIST";
  let playerStart = { x: 54, y: 474 };
  let cart = cfg.cart ? makeSluiceCart(286, 428, tight ? 96 : 264) : null;
  const routeOrder = cfg.layout === 2 ? [3, 0, 5, 1, 6, 2, 4] : [0, 3, 2, 6, 4, 5, 1];
  let keepers = cfg.keepers.map((name, i) => {
    const route = ROUTES[routeOrder[i % ROUTES.length]].map((p) => [...p]);
    const keeper = makeKeeper(name, route, cfg.keeperSpeed + (i % 3) * 2);
    // Start each keeper mid-route so the floor is alive at first sight.
    const seg = Math.floor(rng() * route.length);
    keeper.patrol.index = (seg + 1) % route.length;
    keeper.x = route[seg][0]; keeper.y = route[seg][1];
    keeper.angle = Math.atan2(route[(seg + 1) % route.length][1] - keeper.y,
      route[(seg + 1) % route.length][0] - keeper.x);
    return keeper;
  });
  let tender = makeLampTender([[140, 96], [395, 96], [655, 96], [395, 424], [140, 424]]);
  if (mirror) {
    rooms = rooms.map(mirrorRect); covers = covers.map(mirrorRect);
    grates = grates.map(mirrorRect); mats = mats.map(mirrorRect);
    shadowZones = shadowZones.map(mirrorRect);
    lamps = lamps.map((l) => ({ ...l, x: FIELD.w - l.x }));
    loot = loot.map((i) => ({ ...i, x: FIELD.w - i.x }));
    prizes = prizes.map((p) => ({ ...p, x: FIELD.w - p.x }));
    bankChest = { ...bankChest, x: FIELD.w - bankChest.x - bankChest.w };
    gate = { ...gate, x: 8 };
    playerStart = { x: FIELD.w - 54, y: 474 };
    if (cart) cart = makeSluiceCart(FIELD.w - 428 - 74, FIELD.w - 286 - 74, cart.y);
    keepers = keepers.map((k) => {
      k.patrol.points = k.patrol.points.map(mirrorPoint);
      k.x = FIELD.w - k.x; k.angle = Math.PI - k.angle;
      return k;
    });
    tender.route = tender.route.map(mirrorPoint);
    tender.x = FIELD.w - tender.x;
  }
  return {
    cfg, walls, rooms, covers, lamps, grates, mats, shadowZones, loot, prizes,
    bankChest, gate, playerStart, cart, keepers, tender,
    channels: [{ x: 10, y: 252, w: 768, h: 14 }, { x: 388, y: 10, w: 14, h: 488 }],
  };
}
