import { burst, person, swingSeat, tableau } from "./cast";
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
import { weather } from "./skyline";

const bench = tableau((w, x, y) => {
  const { t, dot } = w;
  dot(x - 16, y - 10, "#955561", 33, 4);
  dot(x - 16, y - 5, gold, 33, 2);
  for (const d of [-1, 1]) {
    dot(x + 12 * d, y - 3, "#815667", 3, 4);
    const approach = ease(t, 0, 0.39),
      sit = ease(t, 0.38, 0.48);
    const a = x + d * (10 + 65 * (1 - approach) - 6 * ease(t, 0.51, 0.75));
    person(w, a, ground(a) + (y - ground(a)) * approach, d === 1 ? pink : cyan, {
      face: -d,
      walk: t < 0.38,
      seat: sit,
      lean: -d * (d === 1 ? 3 : 1) * ease(t, 0.75, 0.86),
    });
  }
});
const umbrella = tableau((w, x) => {
  const { left, width, t, line, dot } = w;
  weather(w, false);
  const join = ease(t, 0.1, 0.48),
    go = ease(t, 0.56, 1);
  const a = x + 20 - 20 * join + width * 0.8 * go,
    b = left - 10 + (x - left + 1) * join + width * 0.8 * go;
  person(w, b, ground(b), pink, { walk: t < 0.48 || t > 0.56 });
  person(w, a, ground(a), cyan, { walk: t < 0.48 || t > 0.56, face: t < 0.5 ? -1 : 1 });
  const r = Math.round(16 * ease(t, 0.21, 0.33)),
    h = ground(a) - 21;
  line(a - 3, h, a - 3, h + 12, gold);
  for (let i = -r; i <= r; i++) {
    const height = Math.round(Math.sqrt(r * r - i * i) * 0.48);
    dot(a - 4 + i, h - height, Math.abs(i) < 6 ? gold : red, 1, height + 1);
  }
});
// TI AMO. Standard Morse timing in units, including the seven-unit word gap.
const message = "111000101000000010111000111011100011101110111";
const windowsSignal = tableau((w, x) => {
  for (const d of [-1, 1]) {
    const a = x + d * 48,
      y = ground(a);
    const i = Math.floor(((w.t - 0.08) * message.length) / 0.8);
    const on = message[i] === "1" && (d < 0 ? i < 9 : i >= 16);
    w.dot(a - 9, y - 14, "#332745", 19, 14);
    for (let j = 0; j < 10; j++) w.dot(a - j, y - 24 + j, ink, j * 2 + 1);
    w.dot(a - 4, y - 11, on ? gold : ink, 9, 7);
    w.dot(a, y - 11, ink, 1, 7);
    if (on) w.fade(0.15, () => w.disc(a, y - 8, 12, gold));
  }
});
const dance = tableau((w, x, y) => {
  const { t, line, dot, fade } = w;
  const turn = ease(t, 0.24, 0.63) * Math.PI * 2;
  const a = x - 5 + 4 * Math.sin(t * 23),
    b = a + 10 * Math.cos(turn);
  const s = person(w, a, ground(a), lilac, { face: b > a ? 1 : -1 });
  const h = person(w, b, ground(b), pink, { face: b > a ? -1 : 1, walk: true });
  const lift = arc(phase(t, 0.24, 0.63));
  line(a, s, (a + b) / 2, s - 9 * lift, gold);
  line(b, h, (a + b) / 2, s - 9 * lift, snow);
  for (let i = 0; i < 13; i++)
    fade(0.6 + 0.4 * Math.sin(i + t * 20), () =>
      dot(x + Math.cos(i + t * 6) * (23 + i), y - 13 + 16 * Math.sin(i + t * 12), gold, 2),
    );
});
const proposal = tableau((w, x) => {
  const { t, dot, line } = w;
  const kneel = ease(t, 0.16, 0.31) - ease(t, 0.57, 0.67),
    hug = ease(t, 0.62, 0.75);
  const a = x - 9 + 5 * hug,
    b = x + 9 - 6 * hug;
  const s = person(w, a, ground(a), lilac, { seat: kneel, lean: hug });
  const h = person(w, b, ground(b) - 9 * arc(phase(t, 0.44, 0.58)), pink, { face: -1, lean: -hug });
  line(a, s, x, s, gold);
  line(b, h, x, s, snow);
  if (t > 0.27 && t < 0.64) {
    dot(x - 3, s - 2, red, 6, 3);
    dot(x - 3, s - 5, red, 2, 3);
    w.star(x, s - 4, snow, 1 + Math.round(2 * arc(phase(t, 0.32, 0.5))));
  }
  for (let i = 0; i < 3; i++)
    burst(
      w,
      x + 43 * (i - 1),
      12 + 10 * (i % 2),
      phase(t, 0.58 + i * 0.09, 0.8 + i * 0.09),
      [cyan, gold, pink][i] ?? gold,
      21,
    );
});
const together = tableau((w) => {
  const { t, width, left, line, dot } = w;
  const x = left + width * (0.12 + 0.78 * (1 - (1 - t) ** 1.5));
  for (let i = 0; i < 5; i++) {
    const a = left + width * (0.14 + i * 0.18),
      y = ground(a);
    dot(a - 1, y - 22, "#693f53", 3, 22);
    for (let j = 0; j < 10; j++)
      w.disc(
        a + 6 * Math.cos(j * 2.4),
        y - 21 + 5 * Math.sin(j * 2.4),
        4,
        t < 0.25 ? pink : t < 0.5 ? "#5cac71" : t < 0.75 ? gold : snow,
      );
  }
  const pose = { walk: true, grey: t > 0.61, lean: ease(t, 0.54, 0.88) * 2 };
  const a = person(w, x, ground(x), lilac, pose),
    b = person(w, x + 10, ground(x + 10), pink, pose);
  line(x + 1, a + 2, x + 5, a + 6, gold);
  line(x + 5, a + 6, x + 9, b + 1, snow);
  if (t > 0.74) line(x + 13, b + 3, x + 15, ground(x + 15) - 1, gold);
});
const lamps = tableau((w) => {
  const { left, width, t, dot, line, disc, fade } = w;
  const x = left + width * (0.06 + 0.88 * phase(t, 0, 0.83));
  for (let i = 0; i < 6; i++) {
    const a = left + width * (0.13 + i * 0.14),
      y = ground(a);
    dot(a, y - 21, lilac, 1, 21);
    dot(a - 2, y - 22, ink, 5, 6);
    if (x >= a - 4) {
      dot(a - 1, y - 21, gold, 3, 4);
      fade(0.16, () => disc(a, y - 19, 9, gold));
    }
  }
  const h = person(w, x, ground(x), gold, { walk: t < 0.83 });
  line(x, h, x + 4, h - 9, snow);
  dot(x + 4, h - 10, gold);
  fade(ease(t, 0.76, 0.89), () => {
    for (let i = 0; i < 42; i++)
      w.star(left + noise(i) * width, -17 + noise(i + 9) * 44, snow, i % 5 ? 0 : 1);
  });
});
const paperBoat = tableau((w, x, y) => {
  const { t, line, dot, sprite } = w;
  person(w, x - 17, y, red, { kid: true, lean: arc(phase(t, 0, 0.22)) * 2 });
  for (let i = 0; i < 80; i++) dot(x - 12 + i, y + Math.sin(i * 0.11), i % 4 ? cyan : lilac, 1, 3);
  const u = ease(t, 0.18, 0.55),
    flight = phase(t, 0.5, 0.98);
  const a = x - 13 + u * 50 + flight * 32,
    b = y - 8 * (1 - ease(t, 0.1, 0.21)) - 106 * flight ** 2;
  if (t < 0.15) dot(a - 3, b - 4, snow, 6, 3);
  else if (t < 0.61) sprite("....w/...ww/..www/.wwwww/wwwwwwww/.wwwwww", a, b);
  else {
    sprite("...w/..www/..wcw/.wwwww/wwwwwww/..oro", a, b);
    dot(a, b, gold, 2, 5);
  }
  line(x - 17, y - 9, x - 12, y - 8, gold);
});
const painter = tableau((w, x, y) => {
  const { t, dot, line } = w;
  person(w, x - 13, y, cyan, {});
  for (const d of [-1, 1]) line(x, y - 22, x + d * 8, y - 1, gold);
  dot(x - 7, y - 21, snow, 16, 14);
  for (let j = 0; j < 12 * t; j++)
    dot(x - 6, y - 20 + j, [lilac, pink, gold, red][Math.floor(j / 3)] ?? red, 14);
  const a = x + Math.sin(t * 38) * 5,
    b = y - 20 + 12 * t;
  line(x - 12, y - 10, a, b, gold);
  dot(a, b, pink, 2, 2);
});
export function sunset(w: World) {
  for (let i = 0; i < 4; i++)
    w.fade(0.36 * ease(w.t, i * 0.23, i * 0.23 + 0.13) * (1 - ease(w.t, 0.9, 1)), () => {
      for (let j = 0; j < 14; j++)
        w.fade(Math.min(1, j / 6), () =>
          w.dot(w.left, -30 + 6 * j, [lilac, pink, gold, red][i] ?? pink, w.width, 6),
        );
    });
}
const wishes = tableau((w, x, y) => {
  person(w, x, y, red, { kid: true, lean: 2 * arc(phase(w.t, 0.1, 0.42)) });
  w.line(x + 3, y - 5, x + 9, y - 13, "#95dd90");
  for (let i = 0; i < 23; i++) {
    const u = ease(w.t, 0.2 + noise(i) * 0.15, 0.66 + noise(i) * 0.24);
    w.star(
      x + 9 + noise(i) * 5 + u * (8 + noise(i + 7) * 88),
      y - 14 - noise(i + 1) * 4 - u * (45 + noise(i + 6) * 29) + Math.sin(u * 11 + i) * 3 * u,
      snow,
      u > 0.88 ? 1 : 0,
    );
  }
});
const pianist = tableau((w, x, y) => {
  const { t, line, dot, disc } = w;
  dot(x, y - 16, "#493565", 20, 16);
  dot(x - 3, y - 10, snow, 12, 2);
  for (let i = 0; i < 6; i++) dot(x - 2 + i * 2, y - 10, ink);
  const s = person(w, x - 8, y, lilac, { seat: 1, lean: 1 });
  line(x - 7, s + 1, x, y - 9 + Math.sin(t * 100), gold);
  for (let i = 0; i < 9; i++) {
    const p = phase(t, 0.03 + i * 0.05, 0.44 + i * 0.05);
    if (!p) continue;
    const a = x + 5 + p * (i * 7 - 29),
      b = y - 17 - (y - 30 + Math.sin(i * 0.98) * 10) * p;
    if (p < 1) {
      disc(a, b, 1, snow);
      dot(a + 1, b - 5, snow, 1, 5);
      dot(a + 1, b - 5, snow, 3);
    } else {
      w.star(a, b, cyan, 1);
      if (i) line(a - 7, 13 - Math.sin(i * 0.98 - 0.98) * 10, a, b, lilac);
    }
  }
});
export function cloudWhale(w: World) {
  const { t, left, width, disc, dot, line, fade } = w;
  const x = left + width + 48 - (width + 100) * t,
    y = 13 + 10 * Math.cos(t * 7);
  fade(0.66 * arc(t), () => {
    for (let j = -35; j <= 30; j++) {
      const h = 11 * Math.sqrt(1 - (j / 36) ** 2) * (j < 0 ? 1 : 1 - j * 0.027);
      const yy = y - 6 * Math.sin(t * 14) * Math.max(0, j / 28);
      dot(x + j, yy - h, cyan, 1, 2 * h + 1);
      dot(x + j, yy + h, snow);
    }
    const tail = y - 6 * Math.sin(t * 14);
    for (const d of [-1, 1])
      for (let i = 0; i < 12; i++) line(x + 29, tail, x + 43 - i, tail + d * i, cyan);
    disc(x - 23, y, 1, ink);
    line(x - 32, y + 4, x - 26, y + 4, ink);
    for (let i = 0; i < 11; i++) {
      const f = (t * 4 + i / 11) % 1;
      disc(x - 17 + f * (i - 6) * 2, y - 10 - 19 * arc(f), 1, snow);
    }
  });
}
const lighthouse = tableau((w, x) => {
  const { t, line, dot, sprite, fade } = w;
  const a = x + 44,
    b = ground(a);
  for (let j = 0; j < 32; j++)
    dot(a - 4 - j * 0.1, b - 32 + j, j % 14 < 6 ? red : snow, 9 + j * 0.2);
  dot(a - 6, b - 34, ink, 13, 3);
  dot(a - 4, b - 40, gold, 9, 6);
  dot(a - 6, b - 42, red, 13, 2);
  const u = ease(t, 0.35, 0.89),
    top = b - 37;
  const beam = (Math.sin(t * 25) * 25 - 9) * (1 - u);
  fade(0.28, () => {
    for (let i = 0; i < 103; i++) dot(a - i, top + ((beam - 13) * i) / 103, snow, 1, 1 + i * 0.25);
  });
  const sx = x - 54 + 80 * u,
    sy = top + beam + 7 * Math.sin(t * 19) * (1 - u) + 35 * u * u;
  sprite("..c./.www/wwwwww/.poop", sx, sy);
  line(a - 26, b - 1, a - 9, b - 1, lilac);
});
const timepiece = tableau((w, x, y) => {
  const { t, disc, line, dot } = w;
  disc(x, 7, 18, lilac);
  disc(x, 7, 16, ink);
  for (let j = 0; j < 12; j++)
    dot(x + 14 * Math.cos((j * Math.PI) / 6), 7 + 14 * Math.sin((j * Math.PI) / 6), gold);
  for (const k of [1, 12])
    line(
      x,
      7,
      x + Math.sin(t * t * k * 6) * (k === 1 ? 8 : 12),
      7 - Math.cos(t * t * k * 6) * (k === 1 ? 8 : 12),
      snow,
    );
  for (const side of [-1, 1]) {
    const a = x + side * 35,
      h = t * 30;
    dot(a, ground(a) - h, gold, 2, h);
    disc(a, ground(a) - h, 9 * t, "#7ab379");
    const angle = t * 16 + (side === 1 ? Math.PI : 0);
    if (Math.sin(angle) > 0)
      disc(x + 65 * Math.cos(angle), 32 - 41 * Math.sin(angle), 5, side === 1 ? gold : snow);
  }
  swingSeat(w, x, y, 0.68 * Math.sin(t * 28));
});
export const poems = {
  bench,
  umbrella,
  windowsSignal,
  dance,
  proposal,
  together,
  lamps,
  paperBoat,
  painter,
  wishes,
  pianist,
  cloudWhale,
  lighthouse,
  timepiece,
};
