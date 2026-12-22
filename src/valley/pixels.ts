// One drawing unit is one pixel of the 640 × 90 mountain backdrop.
export const ink = "#080c21",
  snow = "#fff8d8",
  gold = "#ffbd56",
  cyan = "#74f6ff",
  red = "#ff564d",
  pink = "#fa83be",
  lilac = "#ada7ed";
export const clamp = (n: number) => Math.max(0, Math.min(1, n));
export const phase = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export function ease(t: number, a: number, b: number) {
  const u = phase(t, a, b);
  return u * u * (3 - 2 * u);
}
export const arc = (p: number) => 4 * p * (1 - p);
export const noise = (i: number) => {
  const n = Math.sin(i * 17.73 + 5) * 42758;
  return n - Math.floor(n);
};
export const ground = (x: number) =>
  Math.round(
    77 + 3 * Math.sin(x * 0.041) + 2 * Math.cos(x * 0.067) - 5 * Math.exp(-(((x - 500) / 43) ** 2)),
  );

// Sprite origin is the centre of the bottom edge. Rows above the origin
// are never scaled when a character bends, jumps or turns around.
const colors: Record<string, string> = {
  k: ink,
  w: snow,
  o: gold,
  c: cyan,
  r: red,
  p: pink,
  s: lilac,
  b: "#514690",
  n: "#a45542",
  g: "#7eca74",
  l: "#acf58e",
  d: "#252250",
  t: "#3389ba",
};
export function pixels(
  ctx: CanvasRenderingContext2D,
  left: number,
  width: number,
  t: number,
  seed: number,
) {
  const right = left + width;
  function dot(x: number, y: number, color: string, w = 1, h = 1) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  function line(x: number, y: number, X: number, Y: number, color: string) {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(X - x), Math.abs(Y - y))));
    for (let i = 0; i <= n; i++) dot(x + ((X - x) * i) / n, y + ((Y - y) * i) / n, color);
  }
  function disc(x: number, y: number, r: number, color: string) {
    for (let j = -Math.floor(r); j <= r; j++) {
      const dx = Math.floor(Math.sqrt(r * r - j * j));
      dot(x - dx, y + j, color, 2 * dx + 1);
    }
  }
  function sprite(data: string, x: number, y: number, face = 1) {
    const rows = data.split("/");
    const center = Math.floor(Math.max(...rows.map((row) => row.length)) / 2);
    for (const [j, row] of rows.entries())
      for (const [i, key] of Array.from(row).entries()) {
        const color = colors[key];
        if (color) dot(x + (i - center) * face, y - rows.length + j, color);
      }
  }
  function fade(amount: number, paint: () => void) {
    const alpha = ctx.globalAlpha;
    ctx.globalAlpha *= clamp(amount);
    paint();
    ctx.globalAlpha = alpha;
  }
  function star(x: number, y: number, color: string, r = 2) {
    dot(x - r, y, color, 2 * r + 1);
    dot(x, y - r, color, 1, 2 * r + 1);
    dot(x, y, snow);
  }
  function shadow(x: number, r = 5) {
    dot(x - r, ground(x), ink, 2 * r + 1);
  }
  // Place small vignettes away from the dome and from the cropped edges.
  function spot(fraction: number) {
    const u = (fraction + 0.48 * seed) % 1;
    return Math.round(left + width * (0.12 + u * 0.48));
  }
  return { ctx, left, right, width, t, seed, dot, line, disc, star, sprite, fade, shadow, spot };
}
export type World = ReturnType<typeof pixels>;
