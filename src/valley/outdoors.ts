import { burst, person, tableau } from "./cast";
import {
  arc,
  cyan,
  ease,
  gold,
  ground,
  ink,
  lilac,
  noise,
  phase,
  pink,
  red,
  snow,
  type World,
} from "./pixels";

const downhill = tableau((w, x, y) => {
  const { t, line, dot, disc } = w;
  const span = Math.min(176, w.width * 0.49);
  const start = x - span / 2;
  const slope = (p: number) => y - 56 + 54 * p + 3 * Math.sin(p * 10);
  for (let i = 0; i <= span; i++) {
    const a = start + i,
      b = slope(i / span);
    dot(a, b, "#7687cb", 1, 90 - b);
    dot(a, b, snow, 1, 4);
    if (i % 5 === 0) dot(a, b + 5, cyan);
  }
  for (let i = 1; i <= 5; i++) {
    const p = i / 6,
      a = start + p * span,
      b = slope(p);
    line(a, b, a, b - 11, ink);
    dot(a, b - 11, i % 2 ? red : "#188ded", 7, 4);
  }
  const u = phase(t, 0.07, 0.89);
  const p = u * u;
  const a = start + p * span;
  const leap = arc(phase(p, 0.53, 0.78));
  const b = slope(p) - 17 * leap;
  const tilt = (1.5 * (54 + 30 * Math.cos(p * 10))) / span - leap;
  for (let i = 0; i < 9; i++) {
    const spray = (t * 28 + i / 9) % 1;
    dot(a - 12 * spray, b - 8 * arc(spray) * noise(i), snow, 2, 2);
  }
  line(a - 9, b - 6 * tilt, a + 9, b + 6 * tilt, red);
  dot(a + 9, b + 6 * tilt - 2, red, 2, 3);
  line(a, b, a + 2, b - 4, ink);
  line(a + 2, b - 4, a - 2, b - 7, ink);
  for (let i = 0; i < 5; i++) line(a - 4 + i, b - 7, a + i, b - 12, gold);
  disc(a + 3, b - 15, 3, red);
  dot(a + 2, b - 16, cyan, 5, 2);
  line(a, b - 11, a + 5, b - 8, snow);
  line(a + 5, b - 8, a - 9, b - 5, ink);
  if (leap > 0) w.star(a - 7, b - 17, gold);
});

const threePointer = tableau((w, x, y) => {
  const { t, dot, line, disc, sprite } = w;
  const a = x - 40,
    hoop = x + 34,
    rim = y - 27;
  dot(x - 51, y, "#a25743", 104, 4);
  dot(x - 32, y, snow, 2, 4);
  dot(x + 10, y, snow, 31);
  dot(hoop + 10, rim - 13, lilac, 2, 40);
  dot(hoop + 7, rim - 14, snow, 3, 17);
  const swish = arc(phase(t, 0.64, 0.73));
  for (let i = -5; i <= 5; i += 2) line(hoop + i, rim, hoop + i * 0.6, rim + 7 + 4 * swish, lilac);
  const launch = ease(t, 0.24, 0.34);
  const jump = arc(phase(t, 0.27, 0.43)) + arc(phase(t, 0.74, 0.86));
  const feet = y - 6 * jump;
  const shoulder = person(w, a, feet, red, { lean: jump });
  const dribble = Math.abs(Math.sin(32 * t)) * (1 - launch);
  const hand = feet - 9 - 13 * launch - 4 * dribble;
  line(a + 1, shoulder, a + 6, hand, snow);
  line(a - 2, shoulder, a + 3, hand + 1, snow);
  const flight = phase(t, 0.34, 0.66);
  const fall = phase(t, 0.66, 0.75);
  const bx = a + 7 + (hoop - a - 7) * flight - 17 * phase(t, 0.75, 1);
  const by =
    t < 0.34
      ? hand - 3 + (1 - launch) * (9 - 8 * dribble)
      : rim - 4 * (1 - flight) - 29 * arc(flight) + 24 * fall - 11 * arc(phase(t, 0.75, 0.89));
  disc(bx, by, 3, "#fb852a");
  line(bx - 2, by, bx + 2, by, ink);
  line(bx, by - 2, bx, by + 2, ink);
  dot(hoop - 6, rim, red, 14, 2);
  burst(w, hoop, rim, phase(t, 0.66, 0.8), gold);
  if (t > 0.67)
    sprite("......ooo/..w.....o/.www..ooo/..w.....o/......ooo", hoop - 3, rim - 13 - 7 * swish);
});

function meteorShower(w: World) {
  const { left, width, t, line, disc, fade } = w;
  for (let i = 0; i < 52; i++) {
    const p = phase(t, 0.8 * noise(i), 0.8 * noise(i) + 0.1 + 0.1 * noise(i + 64));
    if (p === 0 || p === 1) continue;
    const a = left + width * noise(i + 102);
    const b = ground(a) - 1;
    const u = phase(p, 0, 0.77);
    const x = a + 105 * (1 - u),
      y = b - (b + 32) * (1 - u);
    if (u < 1) {
      for (let j = 12; j > 0; j--)
        fade(1 - j / 13, () => line(x + 2 * j, y - 2 * j, x, y, j > 6 ? red : gold));
      disc(x, y, i % 6 ? 1 : 3, gold);
      disc(x, y, 1, snow);
    }
    burst(w, a, b, phase(p, 0.77, 1), gold, i % 6 ? 9 : 19);
  }
}

const coaster = tableau((w, x, y) => {
  const { ctx, t, line, dot, disc } = w;
  const span = Math.max(100, Math.min(190, w.width * 0.75));
  const start = Math.max(w.left + 5, x - span / 2);
  const floor = y - 9;
  const loop = span * 0.7;
  const radius = 23;
  const circle = 2 * Math.PI * radius;
  // Sample the track by distance so the cars stay coupled through the inversion.
  function point(u: number) {
    if (u < loop)
      return { a: start + u, b: floor - 46 * Math.sin(Math.PI * phase(u, 32, loop - 8)) ** 2 };
    if (u <= loop + circle) {
      const theta = (u - loop) / radius;
      return {
        a: start + loop + radius * Math.sin(theta),
        b: floor - radius * (1 - Math.cos(theta)),
      };
    }
    return { a: start + u - circle, b: floor };
  }
  const track = [point(0)];
  for (let u = 0.5; u <= span + circle; u += 0.5) {
    const p = point(u),
      prev = track.at(-1);
    if (prev && Math.hypot(p.a - prev.a, p.b - prev.b) >= 0.9) track.push(p);
  }
  const crest = track.findIndex((p) => p.a >= start + (loop + 24) / 2);
  // After the lift, trade height for speed without stopping at the top of the loop.
  let travel = 0;
  const times = track.map((p, i) => {
    if (i > crest) travel += 1 / Math.sqrt(10 + p.b - floor + 46);
    return travel;
  });
  for (let i = 1; i < track.length * ease(t, 0, 0.15); i++) {
    const p = track[i],
      prev = track[i - 1];
    if (!p || !prev) continue;
    if (i % 12 === 0 && p.a < start + loop - 24) {
      line(p.a, p.b, p.a, ground(p.a), lilac);
      line(p.a, p.b, p.a + 9, ground(p.a + 9), "#64518e");
    }
    line(prev.a, prev.b + 2, p.a, p.b + 2, red);
    line(prev.a, prev.b, p.a, p.b, gold);
  }
  const ride = travel * phase(t, 0.52, 0.95);
  const lead =
    t <= 0.52
      ? 26 + (crest - 26) * ease(t, 0.31, 0.52)
      : Math.min(
          track.length - 4,
          times.findIndex((time) => time >= ride),
        );
  for (let i = 0; i < 3; i++) {
    const index = Math.round(lead) - i * 11;
    const pos = track[index],
      next = track[index + 2];
    if (!pos || !next) continue;
    const board = ease(t, 0.1 + i * 0.035, 0.23 + i * 0.035);
    const color = [cyan, pink, gold][i] ?? cyan;
    ctx.save();
    ctx.translate(Math.round(pos.a), Math.round(pos.b));
    ctx.rotate(Math.atan2(next.b - pos.b, next.a - pos.a));
    dot(-5, -11, ink, 3, 9);
    const rx = -1 + 19 * (1 - board);
    const feet = (ground(pos.a + rx) - pos.b) * (1 - board) - 8 * arc(board) - board;
    const shoulder = person(w, rx, feet, color, { kid: true, walk: board < 1, seat: board });
    for (const d of [-1, 1])
      line(rx + d, shoulder, rx + 4 * d, shoulder + 2 - 7 * ease(t, 0.48, 0.54), snow);
    dot(-5, -5, red, 11, 5);
    dot(-5, -6, gold, 11, 2);
    dot(-2, -3, snow, 4);
    for (const d of [-1, 1]) disc(3 * d, 0, 1, ink);
    ctx.restore();
  }
});

const bologna = tableau((w, x, y) => {
  const { t, dot, sprite, disc } = w;
  for (const [a, height, lean] of [
    [x - 36, 65, 1],
    [x - 17, 34, 4],
  ] as const) {
    const base = ground(a);
    for (let i = 0; i < height * ease(t, 0, 0.25); i++) {
      const b = a + (lean * i) / height;
      dot(b - 6, base - i, "#bd6848", 13);
      dot(b - 6, base - i, "#783e44", 4);
      if (i % 9 === 0) dot(b - 7, base - i, "#ed9f60", 15);
      if (i % 9 === 6) dot(b, base - i, ink, 2, 4);
      if (i > height - 6) dot(b - 7, base - i, i > height - 3 ? ink : gold, 15);
    }
  }
  const size = Math.round(21 * ease(t, 0.24, 0.43));
  const b = y - size - 6 * arc(phase(t, 0.43, 0.51));
  if (size) {
    for (let i = 14; i >= 0; i--) disc(x + 16 + i, b - i * 0.4, size, i > 0 ? "#9b3c53" : snow);
    disc(x + 16, b, size - 1, "#fa8798");
    for (let i = 0; i < 25; i++) {
      const r = (size - 3) * Math.sqrt(noise(i));
      dot(x + 16 + r * Math.sin(4 * i), b + r * Math.cos(4 * i), i % 4 ? snow : "#759132", 3, 2);
    }
  }
  for (let i = 0; i < 66; i++) {
    const p = phase(t, 0.42 + noise(i) * 0.43, 0.57 + noise(i) * 0.43);
    if (p === 0 || p === 1) continue;
    const a = w.left + noise(i + 75) * w.width;
    sprite(
      "..oo.../.owwoo./oo..owo/.ooooo./..ono..",
      a + 6 * Math.sin(p * 7 + i),
      -17 + (ground(a) + 17) * p * p,
      i % 2 ? 1 : -1,
    );
  }
});

const squirrels = tableau((w, x) => {
  const { t, sprite, dot } = w;
  for (let i = 0; i < 4; i++) {
    const side = i % 2 ? 1 : -1;
    const p = phase(t, 0.03 + i * 0.19, 0.36 + i * 0.19);
    if (p === 1) continue;
    const nut = x + (i - 1.5) * 4;
    const back = p > 0.5;
    const distance = w.width * (1 - arc(p));
    const a = nut + side * (distance + 5);
    const b = ground(a) - 4 * Math.abs(Math.sin(distance * 0.3));
    const face = back ? side : -side;
    sprite(
      "..ooo......n./.onnno....no./onn..n...ooo./onn.....ookoo/.onn..noooowk/..onnnnoooww./...nnooooww../....nn..nn...",
      a,
      b,
      face,
    );
    const nx = back ? a + face * 6 : nut,
      ny = back ? b - 3 : ground(nut);
    dot(nx - 1, ny - 3, gold, 3, 3);
    dot(nx - 2, ny - 4, "#96412d", 5, 2);
    dot(nx, ny - 5, snow);
    if (back && p < 0.64) w.star(a, b - 13, gold, 1);
  }
});

export const outdoors = { downhill, threePointer, meteorShower, coaster, bologna, squirrels };
