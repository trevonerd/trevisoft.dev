import { burst, monitor, person, smoke, tableau } from "./cast";
import { pet } from "./characters";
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

function flame(w: World, x: number, y: number) {
  for (let j = -4; j <= 4; j++) {
    const h = 2 + (5 - Math.abs(j)) * (1.6 + Math.sin(103 * w.t + j));
    w.dot(x + j, y - h, red, 1, h);
    w.dot(x + j, y - h * 0.6, gold, 1, h * 0.6);
  }
}
function bar(w: World, x: number, y: number, amount: number, color: string) {
  w.dot(x - 13, y, ink, 26, 5);
  w.dot(x - 12, y + 1, color, Math.round(24 * amount), 3);
}
const rest = tableau((w, x, y) => {
  const { t, dot, line } = w;
  const a = x - 59 + 46 * ease(t, 0.01, 0.28) + 84 * ease(t, 0.73, 1),
    b = ground(a);
  const sit = ease(t, 0.27, 0.39) - ease(t, 0.64, 0.75);
  const shoulder = person(w, a, b, lilac, {
    seat: sit,
    walk: t < 0.27 || t > 0.75,
    lean: 2 * arc(phase(t, 0, 0.33)),
  });
  dot(a - 4, shoulder - 6, "#b7cbe4", 8, 5);
  dot(a - 1, shoulder - 4, ink, 5);
  const ready = ease(t, 0.59, 0.78);
  line(a - 2, b - 6, a - 16 + 17 * ready, b - 1 - 20 * ready, snow);
  dot(a - 5, b - 7, gold, 5, 2);
  flame(w, x, y);
  bar(w, a, b - 29, 0.08 + 0.92 * ease(t, 0.32, 0.69), "#56d096");
});
function chest(w: World, x: number, y: number, gap: number) {
  w.dot(x - 9, y - 7, "#a85632", 19, 7);
  w.dot(x - 9, y - 8 - gap, gold, 19, 3);
  w.dot(x - 9, y - 11 - gap, "#a85632", 19, 4);
  for (const d of [-1, 1]) w.dot(x + d * 6, y - 11 - gap, gold, 2, 4);
  w.dot(x - 1, y - 7, ink, 3, 3);
}
const inventory = tableau((w, x, y) => {
  const { t, sprite, star, line } = w;
  person(w, x, y, gold, { lean: Math.sin(t * 46) });
  chest(w, x + 17, ground(x + 17), 0);
  star(x + 17, y - 18, gold);
  for (let i = 0; i < 5; i++) {
    const p = phase(t, 0.08 + i * 0.145, 0.29 + i * 0.145);
    if (!p) continue;
    const a = x - 3 - p * (12 + 13 * i),
      b = y - 9 + (ground(a) - y + 9) * p - 24 * arc(p);
    if (i === 4) pet(w, "cow", a, -1, false, ground(a) - b);
    else if (i === 0) {
      line(a - 5, b - 1, a + 4, b - 8, snow);
      line(a - 5, b - 5, a, b, gold);
    } else
      sprite(
        [
          "",
          "..cc/...c/..ppp/.ppppp/..ppp",
          "...oo/..ooo/.ookoo/oooooo",
          "n/n/n/nnnnnn/n....n/n....n",
        ][i] ?? "",
        a,
        b,
      );
  }
});
const mimic = tableau((w) => {
  const { t, left, width, dot } = w;
  const center = left + 0.58 * width;
  const runAway = ease(t, 0.47, 1);
  const x = center - width * 0.69 * runAway;
  const a = center - 58 + 44 * ease(t, 0, 0.36) - width * 0.72 * runAway;
  person(w, a, ground(a) - 8 * arc(phase(t, 0.37, 0.49)), cyan, {
    walk: true,
    face: t > 0.43 ? -1 : 1,
  });
  const snap = Math.round(ease(t, 0.34, 0.44) * (5 + 3 * Math.sin(75 * t)));
  const y = ground(x) - 5 * runAway * arc((t * 12) % 1);
  chest(w, x, y, snap);
  if (t > 0.29) {
    for (const d of [-1, 1]) dot(x + d * 3, y - snap - 10, red, 2, 2);
    for (let j = -7; j <= 7; j += 3) dot(x + j, y - snap - 6, snow, 2, Math.min(snap, 3));
  }
});
const lastHit = tableau((w, x, y) => {
  const { t, dot, line, disc, fade, sprite } = w;
  const a = x - 36 + 16 * arc(phase(t, 0.06, 0.36));
  fade(1 - ease(t, 0.31, 0.43), () => {
    const h = person(w, a, ground(a), lilac, { walk: true });
    line(a, h, a + 15, h - 6 * Math.cos(32 * t), snow);
  });
  const boss = x + 11;
  fade(1 - ease(t, 0.62, 0.7), () => {
    disc(boss, y - 15, 15, "#774384");
    for (const d of [-1, 1]) {
      line(boss + 8 * d, y - 24, boss + 15 * d, y - 36, gold);
      dot(boss + 6 * d, y - 17, red, 3, 3);
    }
    bar(w, boss, y - 43, 1 - 0.95 * ease(t, 0.12, 0.29), red);
  });
  const hen = x + 60 - 35 * ease(t, 0.35, 0.59) - 14 * ease(t, 0.73, 0.85);
  sprite("..r./.www..w/okwwwww/.wwwww/..o.o", hen, ground(hen) + 2 * arc(phase(t, 0.58, 0.64)));
  burst(w, boss + 12, y - 8, phase(t, 0.62, 0.78), gold);
  if (t > 0.72) sprite("o.o.o/ooooo/.ooo.", hen, ground(hen) - 7 - 9 * (1 - ease(t, 0.72, 0.86)));
});
const quest = tableau((w, x, y) => {
  const { t, line, dot, sprite } = w;
  const out = ease(t, 0.21, 0.4) - ease(t, 0.56, 0.73);
  const a = x + 12 + 32 * out;
  person(w, x, y, gold);
  if (t < 0.2) sprite("oo/oo/oo/oo/../oo", x, y - 22);
  person(w, a, ground(a), cyan, {
    face: t > 0.18 && t < 0.48 ? 1 : -1,
    lean: 3 * arc(phase(t, 0.39, 0.53)),
    walk: out > 0 && out < 1,
  });
  const px = t < 0.46 ? x + 48 : a + 4 - 8 * ease(t, 0.46, 0.54);
  if (t < 0.75) {
    const h = ground(px) - 2 - 5 * ease(t, 0.46, 0.53);
    line(px, h, px, h - 5, "#5cc477");
    dot(px - 1, h - 6, pink, 3, 3);
  } else {
    w.fade(arc(phase(t, 0.75, 1)), () => dot(a - 3, y - 59, gold, 6, 40));
    w.star(a, y - 27, snow, 4);
  }
});
const lag = tableau((w, x, y) => {
  const { t, fade, dot } = w;
  const p = t < 0.69 ? (t / 0.23) % 1 : 0;
  const a = x - 30 + p * 54;
  person(w, a, ground(a), cyan, { walk: t < 0.69, seat: ease(t, 0.69, 0.79) });
  if (p > 0.7) fade(0.45, () => person(w, x - 30, y, pink));
  if (t > 0.69)
    for (let i = 0; i < 4; i++)
      dot(x - 33 + i * 3, y - 22 - i * 2, i < 2 ? red : lilac, 2, 2 + i * 2);
});
const bridge = tableau((w, x, y) => {
  const { t, dot, ctx } = w;
  dot(x - 11, y - 6, ink, 23, 19);
  const p = t < 0.52 ? (t / 0.26) % 1 : phase(t, 0.52, 1);
  const a =
    x - 38 + (t < 0.52 ? 39 * phase(p, 0, 0.68) : 25 * ease(p, 0, 0.27) + 65 * ease(p, 0.64, 1));
  const fall = t < 0.52 ? phase(p, 0.63, 0.95) ** 2 : 0;
  const planks = Math.floor(ease(t, 0.66, 0.82) * 9);
  for (let i = 0; i < planks; i++) dot(x - 12 + 3 * i, y - 2, gold, 3, 2);
  ctx.save();
  ctx.beginPath();
  ctx.rect(w.left, -30, w.width, y + 40);
  ctx.clip();
  person(w, a, (Math.abs(a - x) < 12 ? y - 2 : ground(a)) + fall * 28, red, { walk: true });
  ctx.restore();
});
const loading = tableau((w, x, y) => {
  const { t, line, dot } = w;
  const a = x - 39 + 34 * ease(t, 0, 0.2) + 78 * ease(t, 0.79, 1);
  person(w, a, ground(a), pink, { walk: t < 0.2 || t > 0.79 });
  if (t < 0.79) {
    dot(x + 3, y - 26, cyan, 1, 26);
    bar(w, x, y - 37, t > 0.73 ? 1 : 0.96 * ease(t, 0.14, 0.42), gold);
    if (t > 0.42) {
      const h = arc(((t - 0.42) * 10) % 1);
      line(a, y - 10, x + 1, y - 11 - 11 * h, gold);
      dot(x - 2, y - 14 - 11 * h, lilac, 7, 4);
      if (h < 0.24) w.star(x + 4, y - 13, snow);
    }
  }
});
const couch = tableau((w, x, y) => {
  const { t, dot, line, disc } = w;
  dot(x - 18, y - 9, "#79395d", 36, 9);
  monitor(w, x, y - 18, ink);
  const exchange = ease(t, 0.63, 0.83),
    rally = t < 0.44 || t > 0.84;
  for (const d of [-1, 1]) {
    const a = x + 11 * d;
    const h = person(w, a, y, d === 1 ? lilac : gold, { face: -d, seat: 1 });
    const u = rally ? Math.sin(47 * t + d) * 2 : d * 2;
    dot(x + d * 6, y - 28 + u, snow, 1, 4);
    const c = x + d * 7 * (1 - 2 * exchange),
      b = y - 6 + d * 3 * arc(exchange);
    line(a, h, c, b, snow);
    dot(c - 3, b, d === 1 ? pink : cyan, 6, 3);
    if (!rally && t < 0.62) line(a, h, a + d * 5, y - 21 + 3 * Math.sin(58 * t), gold);
  }
  if (rally) disc(x + 5 * Math.sin(33 * t), y - 26 + Math.cos(29 * t) * 3, 1, gold);
  else w.star(x - 3, y - 26, gold, 2);
});
const platform = tableau((w, x, y) => {
  const { dot, disc, t } = w;
  const u = phase(t, 0.08, 0.82) * 4;
  for (let j = 0; j <= 4; j++) {
    const a = x - 52 + j * 26,
      h = y - j * 6;
    dot(a - 10, h, "#439970", 21, 3);
    dot(a - 9, h + 3, "#a45b3e", 19, 4);
    if (j > u) disc(a, h - 12, 2, gold);
  }
  const a = x - 52 + 26 * u,
    b = y - u * 6 - 18 * arc(u % 1);
  person(w, a, b, cyan, { walk: t < 0.82 });
  if (t > 0.82) w.line(a, b - 10, a + 6 + 2 * Math.sin(t * 93), b - 21, snow);
});
const blocks = tableau((w, x, y) => {
  const { t, dot, fade } = w;
  for (let i = 0; i < 30; i++) {
    const p = phase(t, 0.68, 0.96);
    if (t < i * 0.017) continue;
    const dx = ((i % 6) - 3) * 6,
      dy = -6 * (1 + Math.floor(i / 6));
    if ((i % 6 === 2 || i % 6 === 3) && i < 12) continue;
    fade(1 - p, () =>
      dot(
        x + dx + dx * p * 3,
        y + dy - 23 * arc(p) + p * 36,
        i >= 24 ? red : i % 2 ? gold : "#b07136",
        6,
        6,
      ),
    );
  }
  person(w, x - 25, ground(x - 25), cyan, { face: 1 });
  fade(arc(phase(t, 0.39, 0.74)), () =>
    w.sprite("gggggg/gkggkg/ggkkgg/gggggg/..gg/.gggg/gg..gg", x + 60 - 47 * ease(t, 0.39, 0.67), y),
  );
  burst(w, x, y - 10, phase(t, 0.65, 0.82), gold, 27);
});
const party = tableau((w, x) => {
  const { t, disc, dot, line } = w;
  for (let i = -18; i <= 18; i++) {
    const a = x - 38 + i,
      top = ground(x - 38) - Math.sqrt(324 - i * i) - 6;
    dot(a, top, "#393453", 1, ground(a) - top);
    if (Math.abs(i) < 13) dot(a, top + 6, ink, 1, ground(a) - top - 6);
  }
  for (let i = 0; i < 3; i++) {
    const a = x - 19 + i * 12;
    person(w, a, ground(a), [cyan, gold, pink][i] ?? gold, {});
    if (t > 0.27 && t < 0.47) dot(a - 1, ground(a) - 24, snow, 4, 1);
  }
  const a = x + 91 - 72 * ease(t, 0.03, 0.91),
    h = ground(a);
  dot(a - 10, h - 4, "#9fcb71", 18, 4);
  disc(a, h - 6, 6, "#af5a91");
  disc(a, h - 6, 3, pink);
  line(a - 9, h - 3, a - 11, h - 9, gold);
  dot(a - 12, h - 10, snow, 2);
  person(w, a, h - 9, red, { seat: 1, face: -1 });
});
const loot = tableau((w, x, y) => {
  const { t, dot, line, fade } = w;
  for (const side of [-1, 1]) {
    const a = x + side * (52 - 40 * ease(t, 0, 0.23) + 12 * arc(phase(t, 0.27, 0.51)));
    person(w, a, ground(a), side === 1 ? lilac : gold, { face: -side, walk: t < 0.45 });
    if (t < 0.36) line(a, y - 8, x, y - 11 + 6 * Math.cos(t * 54), snow);
  }
  burst(w, x, y - 10, phase(t, 0.31, 0.5), pink);
  if (t > 0.38) {
    const u = ease(t, 0.38, 0.54) - ease(t, 0.65, 0.8);
    for (let j = 0; j < 5; j++)
      fade(0.23 * u, () => dot(x - j - 1, y - 75 * u, gold, 2 * j + 2, 74 * u));
    w.sprite("wwww/rrrr/rrrr/rrrr/rrrrww/wwwwww", x, y - 12 * arc(phase(t, 0.45, 0.86)));
  }
});
export const games = {
  rest,
  inventory,
  mimic,
  lastHit,
  quest,
  lag,
  bridge,
  loading,
  couch,
  platform,
  blocks,
  party,
  loot,
};

const deploy = tableau((w) => {
  const { t, left, width, dot } = w;
  const x = left + width * 0.28,
    y = ground(x);
  dot(x - 4, y - 9, lilac, 8, 9);
  dot(x - 3, y - 12 + 2 * ease(t, 0.27, 0.34), red, 6, 3);
  const a = x - 26 + 20 * ease(t, 0.05, 0.22) - 90 * ease(t, 0.4, 0.98);
  person(w, a, ground(a), cyan, { face: t > 0.4 ? -1 : 1, walk: t < 0.22 || t > 0.4 });
  if (t > 0.4) dot(a + 2, ground(a) - 11, gold, 4, 7);
  if (t > 0.25 && t < 0.42) w.line(a, y - 10, x, y - 10, gold);
});
const machine = tableau((w, x, y) => {
  const { t } = w;
  const a = x + 9 * ease(t, 0.33, 0.46);
  person(w, a - 17, ground(a - 17), lilac, {});
  monitor(w, a, y);
  if (t > 0.47) {
    smoke(w, a, y - 17, phase(t, 0.47, 1));
    flame(w, a, y - 9);
  } else w.sprite("....g/...g/g.g/.g", a, y - 5);
});
const bug = tableau((w, x, y) => {
  const { t, line, disc } = w;
  const u = ease(t, 0.36, 0.78);
  person(w, x - 17, y, gold, { lean: 2 * arc(phase(t, 0, 0.34)) });
  monitor(w, x, y, u > 0.62 ? cyan : ink);
  line(x - 10, y - 2, x - 10 - 10 * ease(t, 0.24, 0.34), y - 17, gold);
  if (t > 0.33) {
    const a = x - 7 + u * 51,
      b = y - 8 - 28 * arc(u) + 4 * u;
    disc(a, b, 4, red);
    disc(a, b - 3, 2, ink);
    for (let i = -1; i <= 1; i++)
      for (const d of [-1, 1]) line(a, b + 2 * i, a + d * 6, b + i * 3 + Math.sin(110 * t), gold);
  }
});
const conflict = tableau((w, x, y) => {
  const { t, dot } = w;
  for (const side of [-1, 1]) {
    const a = x + side * 25;
    person(w, a, ground(a), side === 1 ? red : cyan, {
      face: -side,
      lean: side * arc(phase(t, 0.42, 0.64)),
    });
    const merge = ease(t, 0.61, 0.89);
    const h = Math.round((17 + side * 6 * (1 - merge)) * ease(t, 0.04, 0.4));
    const color = side === 1 && merge < 0.5 ? "#327e94" : "#8d503d";
    if (h > 0) {
      dot(side < 0 ? x - 17 : x, y - h, color, 17, h);
      for (let i = 0; i < 17; i++) dot(x + i * side, y - h - 10 + i * 0.5, gold, 2, 3);
      if (h > 8) dot(x + side * 9 - 2, y - 8, ink, 5, 5);
    }
  }
});
const abandoned = tableau((w, x) => {
  const { t, dot, line } = w;
  const p = phase(t, 0, 0.91) * 9;
  const a = x - 56 + p * 13;
  person(w, a, ground(a), lilac, { walk: true, lean: 2 * arc(p % 1) });
  for (let i = 0; i < 10; i++) {
    const bx = x - 56 + i * 13,
      by = ground(bx),
      h = (7 + 10 * noise(i)) * ease(p, i, i + 1.6);
    if (!h) continue;
    line(bx, by, bx, by - h, "#67b672");
    dot(bx - 3, by - h + 2, "#84e880", 4, 2);
    dot(bx, by - h + 1, "#63c47a", 4, 2);
    if (h > 10) dot(bx - 1, by - h, pink, 3, 3);
  }
});
export const devStories = { machine, deploy, bug, conflict, abandoned };
