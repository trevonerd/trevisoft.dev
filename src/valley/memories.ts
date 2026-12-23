import { monitor, person, swingSeat, tableau } from "./cast";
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
import { constellation } from "./trevisoft";

const firstRide = tableau((w) => {
  const { left, width, t, line, disc } = w;
  const start = left + width * 0.13;
  const x = start + width * (0.32 * t + 0.39 * ease(t, 0.25, 0.95));
  const dad = Math.min(x - 12, start + width * 0.201 - 12);
  const gy = ground(x);
  for (const d of [-1, 1]) {
    const a = x + d * 6,
      b = ground(a) - 5;
    disc(a, b, 4, snow);
    disc(a, b, 3, ink);
    line(a, b, x, gy - 5, cyan);
    line(a, b, a - d * 3, gy - 11, cyan);
    line(a, b, a + 3 * Math.sin(x * 0.25), b + 3 * Math.cos(x * 0.25), lilac);
  }
  line(x - 4, gy - 11, x + 4, gy - 11, cyan);
  const child = person(w, x - 2, gy - 5, red, {
    kid: true,
    face: t > 0.63 && t < 0.83 ? -1 : 1,
    walk: true,
    stride: x * 0.48,
  });
  line(x, child + 1, x + 5, gy - 12, snow);
  const a = person(w, dad, ground(dad), lilac, { dad: true, walk: x - start < width * 0.201 });
  const clap = 3 * Math.abs(Math.sin(t * 82));
  const release = ease(t, 0.35, 0.43);
  line(
    dad + 2,
    a + 1,
    x - 5 + (dad + 5 - x + 5) * release,
    gy - 10 + (a - gy + 10) * release,
    gold,
  );
  if (t > 0.43) line(dad - 2, a + 1, dad + 5 + clap, a - 1, snow);
});
const computer = tableau((w, x, y) => {
  const { t, line, dot, sprite, star, fade } = w;
  dot(x - 27, y - 5, "#76526a", 56, 5);
  monitor(w, x + 11, y - 5, ink);
  dot(x - 5, y - 7, snow, 16, 2);
  const a = person(w, x - 20, y, lilac, { dad: true, lean: 2 * arc(t) });
  const b = person(w, x - 9, y, red, { kid: true });
  const press = arc(phase(t, 0.39, 0.57));
  line(x - 17, a, x - 11 + 4 * arc(phase(t, 0.1, 0.4)), y - 13 + 3 * arc(t), gold);
  line(x - 7, b, x - 1 + 3 * press, y - 10 + 3 * press, snow);
  if (t < 0.48) {
    if (Math.sin(t * 31) > 0) dot(x + 5, y - 13, cyan, 3);
  } else {
    sprite("...bbb.bbb.../..bbbbbbbbb../.bbbbbbbbbbb./ssssss.ssssss/.ssss...ssss.", x + 11, y - 12);
    fade(arc(phase(t, 0.49, 0.8)), () => star(x + 24, y - 24, gold));
  }
});
const footprints = tableau((w) => {
  const { left, width, t, dot, fade } = w;
  const start = left + width * 0.16,
    end = left + width * 0.84;
  for (let i = left; i < w.right; i++) dot(i, ground(i), snow, 1, 6);
  const outward = ease(t, 0, 0.51),
    back = ease(t, 0.52, 1);
  const x = start + (end - start) * (outward - back);
  const turn = ease(t, 0.47, 0.58);
  const small = x - 12 + 24 * turn;
  for (let i = start; i <= start + (end - start) * outward; i += 6) {
    const step = Math.round((i - start) / 6) % 2;
    dot(i, ground(i) + step * 2, "#746da0", 4, 2);
    if (i <= small || t > 0.5) dot(i, ground(i) + 4 + step, "#9885bb", 2);
  }
  person(w, x, ground(x), lilac, { dad: true, walk: true, face: t < 0.51 ? 1 : -1 });
  const tap = Math.abs(Math.sin(((small - start) * Math.PI) / 6));
  person(
    w,
    small,
    ground(small) + 4 * (1 - turn) + (2 * (Math.round((small - start) / 6) % 2) - 3 * tap) * turn,
    red,
    {
      kid: true,
      walk: true,
      face: t < 0.51 ? 1 : -1,
    },
  );
  for (let i = 0; i < 52; i++)
    fade(0.8, () => dot(left + width * noise(i), -16 + 94 * ((noise(i + 9) + t * 3) % 1), snow));
});
const push = tableau((w, x, y) => {
  const { t, line, fade, star } = w;
  const angle = Math.sin(t * 8 * Math.PI) * (0.28 + 0.93 * ease(t, 0.05, 0.79));
  const { sx, sy } = swingSeat(w, x, y, angle);
  const dad = x - 21 - Math.max(0, x - sx - 13);
  const a = person(w, dad, y, lilac, { dad: true, lean: 2 });
  const contact = 1 - ease(sx - dad, 9, 16);
  const reach = dad + 5 + (sx - dad - 8) * contact;
  line(dad + 3, a, reach, a + 4 + (sy - a - 7) * contact, gold);
  for (let i = 0; i < 8; i++)
    fade(ease(t, 0.45, 0.82) * (0.6 + 0.4 * Math.sin(i + t * 20)), () =>
      star(x - 37 + noise(i) * 74, y - 34 - noise(i + 9) * 18, snow, 1),
    );
});
const telescope = tableau((w, x, y) => {
  const { t, line, star, fade } = w;
  const lift = ease(t, 0.26, 0.49) - ease(t, 0.79, 0.95);
  for (const d of [-1, 1]) line(x + 8, y - 27, x + 8 + d * 10, y - 1, lilac);
  for (let j = 0; j < 5; j++) line(x + 1, y - 26 + j, x + 21, y - 38 + j, j === 0 ? pink : ink);
  line(x + 21, y - 38, x + 24, y - 34, cyan);
  const dad = x - 20 + 12 * ease(t, 0.09, 0.28);
  const a = person(w, dad, y, lilac, { dad: true, walk: t > 0.09 && t < 0.28 });
  const kid = x - 2 - 4 * lift;
  person(w, kid, y - 13 * lift - 3 * arc(phase(t, 0.08, 0.19)), red, {
    kid: true,
    seat: lift,
    lean: 3 * lift,
  });
  const reach = ease(t, 0.14, 0.27);
  line(
    dad + 1,
    a + 1,
    dad + 4 + (kid - dad - 2) * reach,
    a + 5 + (y - a - 10 - 14 * lift) * reach,
    gold,
  );
  for (let i = 0; i < 60; i++)
    fade(ease(t, 0.48 + noise(i) * 0.22, 0.72) * (0.65 + 0.35 * Math.sin(27 * t + i)), () =>
      star(
        w.left + noise(i + 6) * w.width,
        noise(i + 70) * 43 - 18,
        i % 3 ? snow : cyan,
        i % 7 ? 0 : 1,
      ),
    );
});
const legacy = tableau((w) => {
  const { t, star, line, fade, dot } = w;
  const start = w.left + w.width * 0.19;
  const walk = ease(t, 0.3, 0.81),
    grow = ease(t, 0.38, 0.7),
    x = start + (481 - start) * walk;
  const a = person(w, start - 17, ground(start - 17), lilac, { dad: true });
  const y = ground(x);
  line(start - 15, a, start - 6, a + 2, gold);
  const waist = y - 5 - 3 * grow,
    head = waist - 5 - 3 * grow;
  for (const d of [-1, 1]) line(x, waist, x + d * (1 + Math.sin(x * 0.6)), y - 1, lilac);
  dot(x - 2, head, red, 5, waist - head + 1);
  dot(x - 2, head - 5, snow, 5, 5);
  dot(x + 1, head - 4, ink);
  dot(x - 3, head - 6, grow > 0.5 ? ink : red, 6, 2);
  if (grow > 0.75) dot(x + 1, head - 2, ink, 3);
  const hand = ease(t, 0.13, 0.28),
    send = ease(t, 0.78, 0.87);
  const sx = start - 6 + (x + 11 - start) * hand,
    sy = a + 2 + (head - a) * hand;
  line(x, head + 2, x + 5, head, gold);
  star(sx + (501 - sx) * send, sy + (36 - sy) * send, gold, 2);
  fade(ease(t, 0.81, 0.9), () => {
    for (let i = 0; i < 5; i++) fade(0.1, () => w.disc(501, 40, 17 + i * 4, gold));
    for (let i = 0; i < 8; i++) dot(486 + i * 4, 46, snow, 2, 2);
  });
});
const arcade = tableau((w, x, y) => {
  const { dot, t, line, disc, star } = w;
  dot(x - 12, y - 28, "#583461", 25, 28);
  dot(x - 13, y - 29, pink, 27, 3);
  dot(x - 10, y - 24, ink, 21, 14);
  dot(x - 13, y - 9, lilac, 27, 2);
  const a = person(w, x - 18, y, lilac, { dad: true }),
    b = person(w, x + 17, y, red, { kid: true, face: -1 });
  const coin = ease(t, 0.51, 0.65) - ease(t, 0.65, 0.74);
  line(x - 16, a + 2, x - 11 + coin * 4, y - 10 + coin * 6, gold);
  line(x + 15, b + 1, x + 10, y - 10, snow);
  if (t > 0.47 && t < 0.65) disc(x - 11 + coin * 4, y - 10 + coin * 6, 1, gold);
  if (t < 0.38 || t > 0.65) {
    const u = t < 0.38 ? t : t - 0.65;
    dot(x - 6 + 12 * Math.abs(Math.sin(12 * u)), y - 13, cyan, 4, 2);
    dot(x + 6 * Math.cos(21 * u), y - 22 + u * 24, red, 3, 2);
  } else {
    w.sprite("r...r/.r.r./..r../.r.r./r...r", x, y - 14);
    if (t > 0.58) star(x - 3, y - 4, gold, 1);
  }
});
function always(w: World) {
  const { left, width, t, dot, fade } = w;
  const x = Math.round(left + width * 0.37);
  const hill = (a: number) => Math.min(ground(a), Math.round(ground(x) - 18 + ((a - x) / 16) ** 2));
  fade(ease(t, 0, 0.1) - ease(t, 0.92, 1), () => {
    for (let i = x - 90; i <= x + 90; i++) {
      dot(i, hill(i), ink, 1, 90 - hill(i));
      dot(i, hill(i), "#4f4679");
    }
    const a = x - 82 + 75 * ease(t, 0.03, 0.32);
    const b = person(w, a, hill(a), red, {
      walk: t < 0.32,
      seat: ease(t, 0.33, 0.41),
      lean: -ease(t, 0.45, 0.6),
    });
    if (t > 0.73) dot(a + 1, b - 1, "#ba6d47", 2);
  });
  if (t > 0.34) constellation({ ...w, t: phase(t, 0.34, 1), spot: () => x + 45 });
}
export const memories = {
  daniAndMarti,
  firstRide,
  computer,
  footprints,
  push,
  telescope,
  legacy,
  arcade,
  always,
};

function daniAndMarti(w: World) {
  const { t, left, width, sprite, line, fade } = w;
  const x = left - 18 + t * (width + 36);
  const grip = ground(x) - 7 - Math.abs(Math.sin(x * 0.42)) * 2;
  for (const side of [-1, 1]) {
    const a = x + side * 6;
    const bounce = Math.abs(Math.sin(a * 0.42));
    w.shadow(a, 3);
    const shoulder = person(w, a, ground(a) - 3 * bounce, side < 0 ? cyan : pink, {
      kid: true,
      walk: true,
      stride: a * 0.68,
      lean: 1,
    });
    if (side > 0) sprite(".oo..o./ooooooo/noooonn/n....nn", a + 1, shoulder - 2);
    line(a - side + 1, shoulder, x, grip, snow);
    line(a + side * 2, shoulder, a + side * 5, shoulder - 3 + 3 * Math.cos(a * 0.42), snow);
  }
  for (let i = 0; i < 3; i++) {
    const p = (t * 6 + i / 3) % 1;
    fade(arc(p), () => sprite(".p.p./ppppp/.ppp./..p..", x - 14 * p, grip - 13 - p * 13));
  }
}
