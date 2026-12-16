// Named rooms: plates on the floor so routes can be talked about and learned.
export function makeRoom(name, x, y, w, h) { return { name, x, y, w, h }; }
export function roomAt(level, x, y) {
  return level.rooms.find((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) || null;
}
export function roomPlatePos(room) { return { x: room.x + room.w / 2, y: room.y + 18 }; }
