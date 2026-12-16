// LOWWATER palette: ink-teal slate, brass amber, slack green, alarm red.
export const C = {
  bg: "#071318", panel: "#0b1c22", panelEdge: "#2a4a52", ink: "#e8ddc4",
  dim: "#9db3ac", faint: "#637d78", brass: "#e0aa4e", amber: "#f2c96b",
  slack: "#57d98d", seen: "#ff5a4e", cyan: "#57d7e8", cone: "rgba(242,201,107,0.20)",
  coneHot: "rgba(255,90,78,0.30)", floorA: "#12262d", floorB: "#0d1d23",
};
export const SERIF = 'Georgia, "Times New Roman", serif';
export const SANS = '"Segoe UI", Arial, sans-serif';
export function panel(ctx, x, y, w, h, edge = C.panelEdge) {
  ctx.fillStyle = C.panel; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = edge; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
}
export function text(ctx, str, x, y, size, color, font = SANS, align = "left", weight = "") {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`.trim();
  ctx.textAlign = align; ctx.textBaseline = "alphabetic";
  ctx.fillText(str, x, y);
}
export function capsLabel(ctx, str, x, y, color = C.dim) {
  text(ctx, str, x, y, 9.5, color, SANS, "left", "bold");
}
