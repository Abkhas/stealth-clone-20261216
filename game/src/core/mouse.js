// Mouse aim for throwable tools: canvas coordinates, click edge, hover point.
export function makeMouse(canvas) {
  const mouse = { x: 512, y: 320, clicked: false, down: false };
  const toCanvas = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
  };
  canvas.addEventListener("mousemove", (e) => Object.assign(mouse, toCanvas(e)));
  canvas.addEventListener("mousedown", (e) => { Object.assign(mouse, toCanvas(e)); mouse.clicked = true; mouse.down = true; });
  window.addEventListener("mouseup", () => { mouse.down = false; });
  mouse.takeClick = () => { const c = mouse.clicked ? { x: mouse.x, y: mouse.y } : null; mouse.clicked = false; return c; };
  return mouse;
}
