import { walker } from "./characters";
import {
  arc,
  cyan,
  ease,
  gold,
  ground,
  ink,
  lilac,
  phase,
  pink,
  red,
  snow,
  type World,
} from "./pixels";

export function train(w: World) {
  const { t, left, width, line, dot, disc, fade } = w;
  const x = left - 18 + (width + 145) * t,
    y = 60;
  fade(ease(t, 0, 0.035) - ease(t, 0.97, 1), () => {
    for (let i = left; i < left + width; i += 22) {
      dot(i, y + 1, "#28203e", 4, ground(i) - y);
      line(i, y + 8, i + 8, y + 1, ink);
      line(i + 3, y + 8, i - 5, y + 1, ink);
    }
    dot(left, y, lilac, width);
    dot(left, y + 1, ink, width, 2);
    for (let i = 0; i < 4; i++) {
      const a = x - i * 28;
      dot(a - 15, y - 4, ink, 30, 2);
      if (i) {
        dot(a - 12, y - 13, "#973956", 25, 10);
        dot(a - 13, y - 14, ink, 27, 2);
        for (let j = 0; j < 5; j++) dot(a - 10 + 4 * j, y - 10, j % 2 ? gold : snow, 3, 4);
      } else {
        dot(a - 11, y - 16, red, 9, 13);
        dot(a - 12, y - 17, ink, 11, 2);
        dot(a - 9, y - 14, gold, 5, 5);
        dot(a - 2, y - 11, "#36838b", 14, 8);
        dot(a + 6, y - 16, ink, 4, 6);
        dot(a + 5, y - 17, ink, 6, 2);
        dot(a + 12, y - 9, snow, 2, 2);
        fade(0.18, () => {
          for (let j = 1; j < 26; j++) dot(a + 13 + j, y - 8 - j / 4, gold, 1, 1 + j / 2);
        });
      }
      for (const s of [-7, 6]) {
        disc(a + s, y - 3, 3, ink);
        disc(a + s, y - 3, 1, gold);
      }
      if (!i)
        line(
          a - 7 + 2 * Math.cos(x / 3),
          y - 3 + 2 * Math.sin(x / 3),
          a + 6 + 2 * Math.cos(x / 3),
          y - 3 + 2 * Math.sin(x / 3),
          snow,
        );
    }
    for (let i = 0; i < 12; i++) {
      const p = (t * 4 + i / 12) % 1;
      fade(0.8 * (1 - p), () =>
        disc(x + 8 - 72 * p, y - 19 - 24 * p + 2 * Math.sin(i + p * 6), 1 + 5 * p, lilac),
      );
    }
  });
}
export function photo(w: World) {
  const { t, spot, line, sprite, fade } = w;
  const x = spot(0.24),
    y = ground(x);
  const a = x - 42 + 36 * ease(t, 0.01, 0.17) - 6 * ease(t, 0.46, 0.54) - 100 * ease(t, 0.77, 0.99);
  fade(ease(t, 0, 0.06) - ease(t, 0.91, 1), () => {
    walker(w, a, red, t < 0.77 ? 1 : -1, t < 0.17 || t > 0.77);
    if (t > 0.16) {
      const height = 11 * ease(t, 0.16, 0.25);
      for (const side of [-1, 1])
        line(x, y - height, x + side * 4, ground(x + side * 4) - 1, lilac);
      sprite("..oo.../ttttttt/tttwwcc/ttttttt", x, y - height + 2);
    }
    const u = phase(t, 0.29, 0.49);
    if (u > 0 && u < 1)
      sprite(
        "....ccc/...cwwtc/..ttttttt/wwwwwwwwwww/.bbobobobb",
        x + 88 - 176 * u,
        y - 39 + 8 * Math.sin(u * Math.PI),
      );
    fade(arc(phase(t, 0.375, 0.406)), () => w.star(x + 3, y - 14, snow, 6));
    if (t > 0.5 && t < 0.77) {
      const by = ground(a) - 9 - 7 * ease(t, 0.5, 0.56);
      line(a, ground(a) - 7, a + 5, by, gold);
      sprite("wwwwwwwww/wbbbbbbbw/wbbbcbbbw/wbbwwwbbw/wbbooobbw/wwwwwwwww/wwwwwwwww", a + 6, by);
      if (t > 0.64) sprite("ooo/..o/.o./.../.o.", a - 4, by - 1);
    }
  });
}
export function bike(w: World) {
  const { left, width, t, dot, line, disc } = w;
  const start = left + width * 0.29,
    stop = left + width * 0.65;
  const slope = ease(t, 0, 0.38),
    coast = ease(t, 0.38, 0.59),
    back = ease(t, 0.62, 0.77);
  const x =
    left -
    20 +
    (start - left + 20) * slope +
    (stop - start) * coast -
    (stop - start - 6) * back +
    (left + width - stop + 22) * ease(t, 0.82, 1) +
    (stop - start - 6) * ease(t, 0.82, 1);
  const d = t > 0.61 && t < 0.81 ? -1 : 1;
  const y = ground(x) - 5;
  for (const s of [-6, 6]) {
    const yy = ground(x + s) - 5;
    disc(x + s, yy, 4, lilac);
    disc(x + s, yy, 3, ink);
    line(x + s, yy, x, y - 2, cyan);
    line(x + s, yy, x + s / 2, y - 6, cyan);
  }
  line(x - 4, y - 6, x + 4, y - 6, cyan);
  const lean = arc(phase(t, 0.74, 0.84));
  const head = x + d * (2 + 3 * lean),
    hy = y - 13 + 9 * lean;
  line(x - d * 3, y - 7, head, hy, gold);
  line(head, hy + 2, x + 6 * d, y - 7, gold);
  for (const side of [-1, 1])
    line(
      x - 2 * d,
      y - 7,
      x + side * 2 * Math.sin(x * 0.45),
      y - 2 + side * 2 * Math.cos(x * 0.45),
      pink,
    );
  disc(head, hy, 2, snow);
  const fall = phase(t, 0.38, 0.55),
    catchHat = ease(t, 0.78, 0.825);
  const bx = t < 0.38 ? head : start + 2 + fall * 2;
  const by =
    t < 0.38
      ? hy - 3
      : ground(start) - 21 + (ground(bx) - ground(start) + 19) * fall - 9 * arc(fall);
  dot(bx + (head - bx) * catchHat - 2, by + (hy - 3 - by) * catchHat, red, 6, 2);
}
export function fishing(w: World) {
  const { t, spot, line, dot, sprite, fade } = w;
  const x = spot(0.23),
    y = ground(x);
  fade(ease(t, 0, 0.12) - ease(t, 0.88, 1), () => {
    for (let i = 3; i < 68; i++) {
      const depth = Math.round(5 * Math.sin((Math.PI * (i - 3)) / 65));
      dot(x + i, y + 2 - depth, "#225287", 1, depth * 2);
      if (i % 8 === 0) dot(x + i + Math.sin(31 * t + i), y, cyan, 3);
    }
    walker(w, x, gold, 1, false);
    const cast = ease(t, 0.13, 0.26),
      reel = ease(t, 0.55, 0.73);
    const rod = x - 7 + 18 * cast - 7 * reel,
      tip = y - 18 + 6 * cast - 12 * reel + (t > 0.44 && t < 0.57 ? 2 * Math.sin(t * 112) : 0);
    line(x, y - 8, rod, tip, gold);
    const bx = rod + 16 * cast - 15 * reel,
      by = tip + 6 + 6 * cast - 5 * reel - 13 * arc(cast);
    line(rod, tip, bx, by, lilac);
    dot(bx - 1, by, red, 3, 2);
    if (t > 0.55) sprite("nnn/nnn/nno/nnnnnn/kkkkkk", bx + 1, by + 6);
    if (t > 0.43 && t < 0.58) line(bx - 4, y, bx + 4, y, snow);
  });
}
export function marshmallows(w: World) {
  const { t, spot, line, dot, fade } = w;
  const x = spot(0.31),
    y = ground(x);
  fade(ease(t, 0, 0.1) - ease(t, 0.9, 1), () => {
    for (let i = -3; i <= 3; i++) {
      const size = 2 + (4 - Math.abs(i)) * (1 + 0.5 * Math.sin(115 * t + i));
      dot(x + i, y - size, red, 1, size);
      dot(x + i, y - size / 2, gold, 1, size / 2);
    }
    for (const d of [-1, 1]) {
      const panic = d === 1 ? ease(t, 0.45, 0.52) - ease(t, 0.74, 0.81) : 0;
      const a = x + d * (13 + 5 * panic);
      walker(w, a, d === 1 ? red : cyan, -d, false);
      const bx = x + d * 2 + panic * (10 + 7 * Math.sin(t * 89)),
        by = y - 7 - 8 * panic - 4 * panic * Math.cos(t * 89);
      line(a, ground(a) - 7, bx, by, gold);
      dot(bx - 1, by - 2, d === 1 && t > 0.77 ? ink : snow, 3, 3);
      if (d === 1 && t > 0.4 && t < 0.77) {
        const size = 3 + Math.sin(t * 111) * 2;
        dot(bx - 1, by - 2 - size, red, 3, size);
        dot(bx, by - 4, gold, 1, 3);
      }
    }
  });
}

const porcino =
  "...nnnnn../.noonnnnn./noonnnnnnn/nnnnnnnnnn/.owwwwwwo./....wws.../...wwwss../...wwwss../...wwwss../....wws...";

export function forager(w: World) {
  const { t, width, left, seed, fade, sprite, shadow, line, dot, star } = w;
  const stride = Math.min(42, width * 0.19);
  const start = Math.round(left + width * (0.15 + seed * 0.12));
  // Each stop takes a quarter of the scene. The last quarter is the celebration.
  const stop = Math.min(2, Math.floor(t * 4));
  const beat = t * 4 - stop;
  const walk = ease(beat, 0, 0.49);
  const reach = ease(beat, 0.49, 0.61) - ease(beat, 0.61, 0.73);
  const toss = ease(beat, 0.73, 0.96);
  const jump = arc(phase(t, 0.8, 0.9));
  const crouch = arc(phase(t, 0.76, 0.8)) + arc(phase(t, 0.9, 0.93));
  const x = Math.round(start + stride * (stop + walk));
  const step = walk < 1 ? Math.sin(x * 0.65) : 0;
  const y = ground(x) - Math.round(19 * jump);
  const hip = y - 6 + Math.round(3 * reach + 2 * crouch + Math.abs(step));
  const shoulder = x + Math.round(3 * reach);
  const basket = x - 12;
  const rim = hip - 2 - Math.round(4 * jump);

  fade(ease(t, 0, 0.04) - ease(t, 0.96, 1), () => {
    shadow(x, 5);
    for (const side of [-1, 1]) {
      const foot = x + Math.round(side * (1 + 2 * step + 3 * jump));
      const toe =
        ground(foot) + y - ground(x) - 1 - Math.round(2 * jump + Math.max(0, side * step));
      line(x + side, hip, foot, toe, lilac);
      dot(foot - 1, toe, ink, 3);
      dot(foot, toe, gold, 2);
    }
    line(x - 2, hip - 4, basket + 5, rim - 1, "#7eca74");
    dot(basket + 5, rim - 2, snow, 2, 2);
    sprite(
      "..ggggg../.glggggg./.nnnnnnn./ggggggggg/.nnwwwkw./..swwwww./..sswww../.rrrrrrr./.ggggggo./.ggglggg./.ggglggg./.nnnonnn.",
      shoulder,
      hip,
    );
    const handX = shoulder + 4 + 3 * reach + jump;
    const handY =
      hip - 1 + 2 * reach - 9 * (ease(beat, 0.61, 0.73) - ease(beat, 0.75, 0.93)) - 10 * jump;
    line(shoulder + 2, hip - 4, handX, handY, "#acf58e");

    for (const [i, offset] of [-4, 4, 0].entries()) {
      const patch = Math.round(start + stride * (i + 1)) + 11;
      const base = ground(patch);
      const target = rim + (i === 2 ? -2 : 3);
      if (i > stop || (i === stop && beat < 0.61)) {
        shadow(patch, 4);
        sprite(porcino, patch, base);
      } else if (i < stop || toss === 1) {
        sprite(porcino, basket + offset, target);
      } else {
        const lift = ease(beat, 0.61, 0.73);
        const mx = patch - 4 * lift;
        const my = base + (ground(x) - 14 - base) * lift;
        sprite(
          porcino,
          mx + (basket + offset - mx) * toss,
          my + (target - my) * toss - 13 * arc(toss),
        );
      }
    }
    dot(handX, handY, snow, 2, 2);
    sprite(
      "ooooooooooooooo/.nnnnnnnnnnnnn./.noonoonoonoon./..nnoonoonoon../..noonoonoonn../...nnnnnnnnn...",
      basket,
      rim + 6,
    );
    const joy = phase(t, 0.8, 0.96);
    fade(arc(joy), () => {
      sprite(".pp.pp./pwppppp/ppppppp/.ppppp./..ppp../...p...", x, ground(x) - 39 - 8 * joy);
      for (const side of [-1, 1]) star(x + side * (16 + 12 * joy), ground(x) - 32 - 10 * joy, gold);
    });
  });
}
