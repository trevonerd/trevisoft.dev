import { arc, ease, gold, ground, ink, noise, phase, snow, type World } from "./pixels";

const grass = "#74c761",
  grassLight = "#b9ed73",
  green = "#239941",
  yellow = "#ffdc39";
const white = "#ffffff",
  peach = "#f3ae7b",
  shirt = "#5cd5ef",
  denim = "#395399";

// The axle of each wheel follows the trail independently. The deck cuts between them.
function mower(w: World, x: number, y: number) {
  const { dot, line, disc } = w;
  dot(x - 10, y - 12, yellow, 7, 3);
  dot(x - 11, y - 17, ink, 3, 8);
  dot(x - 10, y - 16, yellow, 2, 6);
  dot(x - 12, y - 10, green, 16, 6);
  dot(x - 11, y - 10, grassLight, 10);
  dot(x - 5, y - 6, ink, 20, 3);
  dot(x - 2, ground(x) - 3, yellow, 12, 2);
  dot(x - 3, ground(x) - 2, "#e49729", 14);
  dot(x + 5, y - 13, green, 12, 9);
  dot(x + 6, y - 14, grassLight, 10);
  dot(x + 5, y - 11, yellow, 12);
  dot(x + 14, y - 10, ink, 3, 4);
  dot(x + 15, y - 12, snow, 2, 2);
  for (let i = 0; i < 3; i++) dot(x + 7 + i * 2, y - 9, "#125534", 1, 3);
  line(x + 5, y - 9, x + 2, y - 16, ink);
  line(x, y - 15, x + 5, y - 17, ink);
  for (const [offset, r] of [
    [-8, 5],
    [12, 3],
  ] as const) {
    const cx = x + offset,
      cy = ground(cx) - r - 1;
    disc(cx, cy, r, ink);
    disc(cx, cy, r - 1, "#303047");
    disc(cx, cy, r - 2, yellow);
    const angle = x / r;
    dot(cx + (r - 1) * Math.sin(angle), cy - (r - 1) * Math.cos(angle), "#68617e");
    dot(cx, cy, "#995427");
  }
}

function papone(w: World, x: number, y: number, wave: number, lift: number) {
  const { t, dot, line } = w;
  const turn = ease(t, 0.417, 0.45);
  const reach = wave * Math.sin((t - 0.46) * 88);
  for (const d of [-1, 1]) {
    const knee = x + 5 * (1 - lift) + d * 2 * lift;
    const foot = x + 5 * (1 - lift) + d * 2;
    line(x + d, y, knee, y + 1 + 3 * lift, denim);
    line(knee, y + 1 + 3 * lift, foot, y + 6 + 2 * lift, denim);
    dot(foot - 1, y + 7 + 2 * lift, ink, 4, 2);
  }
  dot(x - 3, y - 8, shirt, 7, 8);
  dot(x - 3, y - 2, denim, 7, 3);
  for (const d of [-1, 1]) dot(x + d * 2, y - 7, denim, 1, 6);
  const hx = x + 8 * (1 - lift),
    hy = y - 4 - 6 * lift;
  line(x + 3, y - 6, hx, hy, shirt);
  dot(hx - 1, hy - 1, peach, 2, 2);
  const elbow = x - 3 - 4 * wave;
  const hand = x + 1 - 8 * wave + reach * 3;
  const handY = y - 2 - 12 * wave;
  line(x - 3, y - 6, elbow, y - 3 - 5 * wave, shirt);
  line(elbow, y - 3 - 5 * wave, hand, handY, peach);
  dot(hand - 1, handY - 1, peach, 3, 3);
  if (wave > 0.8) dot(hand + 1, handY - 2, snow);
  // White temples, eyebrows and upturned moustache against a warm face.
  const h = x + Math.round(1 - turn);
  dot(h - 4, y - 15, peach, 9, 7);
  dot(h - 3, y - 17, white, 7, 2);
  dot(h - 4, y - 16, white, 9, 2);
  dot(h - 5, y - 15, "#d4dbf8", 2, 4);
  dot(h + 4, y - 15, white, 1, 3);
  dot(h - 2, y - 13, white, 2);
  dot(h + 2, y - 13, white, 2);
  if (turn > 0.45) dot(h - 2, y - 12, ink);
  dot(h + 3, y - 12, ink);
  dot(h, y - 9, "#9f473b", 2);
  for (const d of [-1, 1]) {
    dot(h + (d === 1 ? 1 : -3), y - 11, white, 3);
    dot(h + (d === 1 ? 2 : -4), y - 10, white, 3);
    dot(h + 4 * d, y - 11, white);
  }
}

export function paponeRide(w: World) {
  const { t, left, width, dot, fade, disc, star, line } = w;
  const stop = left + width * 0.52;
  const start = left - 22;
  // Cruise at a steady speed, then coast to a halt without a jump in velocity.
  const drive = phase(t, 0, 0.42);
  const x = Math.round(start + ((stop - start) * (drive - 0.1 * phase(drive, 0.8, 1) ** 2)) / 0.9);
  const y = Math.round((ground(x - 8) + ground(x + 12)) / 2);
  const lift = ease(t, 0.59, 0.79);
  const glow = ease(t, 0.68, 0.8);
  const px = x - 5 + Math.round(11 * Math.sin(lift * Math.PI));
  const py = y - 12 - (y - 12) * lift;
  fade(ease(t, 0, 0.035) - ease(t, 0.77, 0.94), () => {
    for (let i = left; i <= Math.floor(stop); i++) {
      const blade = i <= x ? 1 : 2 + Math.floor(noise(i) * 5);
      dot(i, ground(i) - blade, i % 3 ? grass : grassLight, 1, blade);
    }
    for (let k = 0; k < 11; k++) {
      const u = (t * 41 + noise(k)) % 1;
      const a = x - 3 - u * 17;
      if (drive < 0.96)
        dot(a, ground(a) - 1 - arc(u) * (4 + noise(k) * 5), k % 2 ? grassLight : grass, 2);
    }
  });
  fade(1 - ease(t, 0.64, 0.76), () => mower(w, x, y));
  if (t > 0.55) {
    for (let i = 0; i < 26; i++) {
      const u = phase(t, 0.55 + noise(i) * 0.19, 0.76 + noise(i) * 0.15);
      fade(arc(u), () =>
        star(
          px + Math.sin(i * 7 + u * 3) * (16 - u * 8),
          y - 8 - u * (y + 6),
          i % 3 ? gold : snow,
          i % 5 ? 0 : 1,
        ),
      );
    }
  }
  const wave = ease(t, 0.44, 0.47) - ease(t, 0.61, 0.68);
  fade(1 - glow, () => papone(w, px, py, wave, lift));
  const light = ease(t, 0.67, 0.775) - ease(t, 0.95, 1);
  if (light <= 0) return;
  const sy = py - 9;
  const pulse = 1 + Math.sin(t * 82);
  const rays = Math.round(5 + pulse + 6 * arc(phase(t, 0.74, 0.82)));
  fade(light, () => {
    for (let r = 3; r <= 19; r += 4) fade(0.09, () => disc(px, sy, r + pulse, gold));
    for (const d of [-1, 1]) {
      const ray = Math.round(rays * 0.48);
      line(px - ray, sy - ray * d, px + ray, sy + ray * d, "#ffe087");
    }
    star(px, sy, gold, rays);
    disc(px, sy, 3, snow);
    star(px, sy, white, rays - 2);
  });
}
