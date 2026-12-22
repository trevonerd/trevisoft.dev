import { pet, walker } from "./characters";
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

export function homecoming(w: World) {
  const { t, spot, sprite, fade, dot, disc } = w;
  const x = spot(0.35),
    y = ground(x);
  const sx = x - 96 * (1 - ease(t, 0, 0.2)) + 180 * phase(t, 0.68, 0.86) ** 3,
    sy = y - 49 - 33 * phase(t, 0.69, 0.86) ** 2;
  fade(ease(t, 0, 0.1) - ease(t, 0.78, 0.86), () => {
    fade(0.36 * (ease(t, 0.2, 0.26) - ease(t, 0.58, 0.67)), () => {
      for (let i = 0; i < 45; i++) {
        const r = 2 + Math.floor(i * 0.2);
        dot(x - r, sy + 4 + i, cyan, r * 2 + 1);
      }
    });
    sprite(
      ".......cccccc/......cwwccctc/.....cwwccccttc/....cctttttttttc/..ssssssssssssssss/wwwwwwwwwwwwwwwwwwww/.bbbbbbbbbbbbbbbbbb/...dddddddddddddd",
      sx,
      sy + 4,
    );
  });
  const lift = 44 * (1 - ease(t, 0.27, 0.57));
  const cow = x + 53 * ease(t, 0.74, 1),
    head = ground(cow) - lift - 9;
  fade(ease(t, 0.26, 0.33) - ease(t, 0.94, 1), () => {
    fade(0.55, () => disc(cow + 4, head, 6, cyan));
    pet(w, "cow", cow, 1, t > 0.74, lift);
    dot(cow + 6, head - 4, snow, 2);
    dot(cow + 8, head - 3, snow, 1, 2);
  });
}
export function hitchhiker(w: World) {
  const { t, spot, sprite, fade, dot, line } = w;
  const x = spot(0.37),
    y = ground(x);
  for (let i = 0; i < 3; i++) {
    const u = phase(t, 0.05 + i * 0.2, 0.21 + i * 0.2);
    if (!u || u === 1) continue;
    const sx = x - 103 + 206 * u;
    const sy = y - 28 - i * 7;
    fade(arc(u), () => sprite("...r/..www/rrwctwwr/..www/...r", sx, sy));
  }
  const land = ease(t, 0.6, 0.75),
    depart = ease(t, 0.87, 1);
  const sx = x + 99 * (1 - land) - 126 * depart,
    sy = y - 41 + 23 * land - 39 * depart;
  fade(ease(t, 0, 0.1) - ease(t, 0.795, 0.87), () => {
    const by = y - 14 * ease(t, 0.75, 0.86);
    sprite(
      "...g....g/....g..g/...gggggg/..ggkggkgg/.gggggggggg/.lggggggggl/.l.g....g.l/...gg..gg",
      x,
      by,
    );
    dot(x + 6, by - 17, gold, 1, 15);
    dot(x + 4, by - 18, snow, 15, 9);
    w.disc(x + 11, by - 14, 3, pink);
    line(x + 6, by - 12, x + 16, by - 16, ink);
  });
  fade(ease(t, 0.58, 0.67) - ease(t, 0.94, 1), () => {
    sprite(".....cccc/....cwwwcc/...cctttttc/.ssssssssssss/ooooorrrrooooo/..bbbbbbbbbb", sx, sy);
    if (t > 0.75 && t < 0.87) dot(sx - 3, sy, cyan, 7, 1);
  });
}
export function portals(w: World) {
  const { t, spot, dot, fade, ctx } = w;
  const x = spot(0.22),
    other = x + 56;
  fade(ease(t, 0, 0.08) - ease(t, 0.86, 0.98), () => {
    for (const px of [x, other]) {
      for (let i = -9; i <= 9; i++) {
        const dx = Math.round(4 * Math.sqrt(1 - (i / 9) ** 2));
        dot(px - dx, ground(px) - 10 + i, px === x ? cyan : gold, 2 * dx + 1);
        if (dx > 1) dot(px - dx + 2, ground(px) - 10 + i, ink, 2 * dx - 3);
      }
    }
  });
  const entry = phase(t, 0, 0.26),
    u = phase(t, 0.26, 0.799);
  const cycles = u * 2 + u * u * 3;
  const fly = phase(t, 0.799, 0.99);
  const pos = t < 0.26 ? x - 39 + entry * 39 : fly ? other + fly * 100 : other - 56 * (cycles % 1);
  fade(ease(t, 0, 0.07) - ease(t, 0.93, 1), () => {
    ctx.save();
    ctx.translate(0, -arc(fly) * 62);
    walker(w, pos, lilac, t < 0.26 || fly ? 1 : -1);
    ctx.restore();
  });
}
export function dinosaur(w: World) {
  const { t, spot, sprite, dot, line, fade } = w;
  const x = spot(0.28),
    u = ease(t, 0.11, 0.44),
    follow = ease(t, 0.62, 0.98);
  const d = x - 63 + 63 * u + 84 * follow;
  fade(arc(phase(t, 0, 0.34)), () => {
    w.disc(x - 63, ground(x - 63) - 12, 13, cyan);
    w.disc(x - 63, ground(x - 63) - 12, 11, ink);
  });
  fade(ease(t, 0.05, 0.13) - ease(t, 0.54, 0.67), () =>
    walker(w, x - 41 + 141 * ease(t, 0.08, 0.68), red, 1),
  );
  fade(ease(t, 0.09, 0.18) - ease(t, 0.89, 1), () => {
    const y = ground(d);
    const step = 2 * Math.sin(d * 0.5);
    for (const side of [-1, 1])
      line(
        d + side * 2,
        y - 6,
        d + side * (2 + step),
        ground(d + side * (2 + step)) - 1,
        "#69b886",
      );
    sprite(
      "............ggggggg/...........gggkwgggg/...........ggggggggg/..........gggo.w.w./.........ggggggggg/.....gggggggo/gggggggggggo.g/..ggggggggoo/....gggggooo",
      d,
      y - 4,
    );
    const bx = d + 12 + 6 * Math.sin(t * 35),
      by = y - 19 + 5 * Math.sin(t * 51);
    fade(ease(t, 0.4, 0.48), () => {
      dot(bx - 2, by, pink, 5, Math.abs(Math.sin(150 * t)) * 3 + 1);
      dot(bx, by, ink, 1, 3);
    });
  });
}
export function code(w: World) {
  const { spot, t, sprite, fade, ctx } = w;
  const x = spot(0.41);
  const steps = [
    "..w../.www./wwwww/..w../..w..",
    "..w../..w../wwwww/.www./..w..",
    "..w../.w.../wwwww/.w.../..w..",
    "..w../...w./wwwww/...w./..w..",
    "www./w..w/www./w..w/www.",
    ".ww./w..w/wwww/w..w/w..w",
  ];
  const seq = [0, 0, 1, 1, 2, 3, 2, 3, 4, 5];
  fade(ease(t, 0, 0.06) - ease(t, 0.93, 1), () => {
    const index = Math.floor((t - 0.1) / 0.055);
    const move = seq[index],
      jump = arc(phase(t, 0.68, 0.8));
    const px = x + (move === 2 ? -6 : move === 3 ? 6 : 0) + 70 * ease(t, 0.8, 1);
    ctx.save();
    ctx.translate(0, move === 0 ? -5 : move === 1 ? 2 : -10 * jump);
    walker(w, px, red, move === 2 ? -1 : 1, t > 0.8);
    ctx.restore();
    seq.forEach((value, i) => {
      const s = steps[value];
      if (i <= index && s && t < 0.68) sprite(s, x - 32 + i * 7, ground(x) - 26);
    });
    fade(arc(phase(t, 0.68, 0.92)), () =>
      sprite(
        ".g..g..g.ggg/gg..g..g.g..g/.g..g..g.ggg/.g..g..g.g/ggg..gg..g",
        x,
        ground(x) - 22 - 13 * jump,
      ),
    );
  });
}
export function glitch(w: World) {
  const { t, spot, fade, dot } = w;
  const u = t < 0.5 ? t : t - 0.5;
  const x = spot(0.42) - 52 + 109 * phase(u, 0.035, 0.43);
  fade(ease(u, 0.01, 0.09) - ease(u, 0.36, 0.44), () => {
    pet(w, "kitten", x, 1, true);
    if (t > 0.5 && Math.sin(t * 91) > 0.72) {
      for (let i = 0; i < 5; i++)
        dot(x - 6 + noise(i) * 8, ground(x) - i * 2, i % 2 ? cyan : pink, 8);
    }
  });
}
export function raid(w: World) {
  const { t, spot, dot, disc, line, star, fade } = w;
  const x = spot(0.45);
  const u = ease(t, 0.03, 0.26);
  fade(ease(t, 0, 0.1) - ease(t, 0.92, 1), () => {
    for (let i = 0; i < 3; i++) {
      const px = x - 13 - 15 * i - 34 * (1 - u) + (i ? 0 : 12 * arc(phase(t, 0.27, 0.49)));
      walker(w, px, [gold, lilac, cyan][i] ?? gold, 1, u < 1);
      line(px + 5, ground(px) - 6, px + 6, ground(px) - 16, snow);
      if (i === 2) dot(px + 4, ground(px) - 15, cyan, 5);
    }
    for (let i = 0; i < 4; i++) {
      const p = phase(t, 0.22 + i * 0.095, 0.34 + i * 0.095);
      fade(arc(p), () => star(x - 25 + 47 * p, ground(x) - 15 - 7 * arc(p), i % 2 ? pink : cyan));
    }
    const bx = x + 24 - 7 * ease(t, 0.07, 0.5),
      y = ground(bx);
    fade(1 - ease(t, 0.59, 0.68), () => {
      dot(bx - 13, y - 4, "#ade372", 25, 4);
      disc(bx, y - 11, 9, pink);
      disc(bx, y - 11, 6, "#943e76");
      disc(bx, y - 11, 3, gold);
      for (const side of [0, 4]) {
        line(bx - 11, y - 4, bx - 16 + side, y - 11, gold);
        disc(bx - 16 + side, y - 11, 1, snow);
      }
    });
    if (t > 0.61) {
      const by = y - 7 - 22 * arc(phase(t, 0.61, 0.8));
      line(bx - 5, by + 5, bx + 5, by - 5, gold);
      line(bx - 6, by, bx, by + 6, gold);
      star(bx + 5, by - 5, snow, Math.round(2 + Math.sin(60 * t)));
    }
  });
}
export function dragon(w: World) {
  const { t, spot, sprite, fade, line, disc } = w;
  const x = spot(0.36),
    rise = ease(t, 0, 0.32) - ease(t, 0.74, 0.98),
    sneeze = arc(phase(t, 0.55, 0.69));
  const y = 76 - 58 * rise + 5 * sneeze;
  fade(rise, () => {
    for (let j = 0; j < 52; j++) {
      const dx = 6 * Math.sin(j / 11);
      line(x + dx - 6, y + j, x + dx + 7, y + j, "#573178");
      line(x + dx + 4, y + j, x + dx + 7, y + j, "#d18a7e");
    }
    for (const side of [-1, 1]) {
      for (let i = 0; i < 34; i++) {
        const h = 12 + Math.sin(17 * t) * 5;
        const depth = (1 - i / 34) * (20 + 4 * Math.cos(i * 0.5));
        const top = y + 9 - (h * i) / 34;
        w.dot(x + side * (4 + i), top, "#993967", 1, depth);
        w.dot(x + side * (4 + i), top, pink);
      }
    }
    sprite(
      "..oo.......oo/..roo.....oor/..bbbbb.bbbbb/...bbbbbbbbb../..bbowbbbbowbb/.bbbkobbbbkobb/bbbbbbbbbbbbbbb/..bbrrrrrrrbbbbbb/....rrrkrrrkrrrr/.....ww....ww",
      x + 5,
      y + 4,
    );
    const p = phase(t, 0.58, 0.77);
    fade(arc(p), () => {
      disc(x + 12 + p * 15, y + 2 - p * 10, 3, red);
      disc(x + 12 + p * 15, y + 2 - p * 10, 2, gold);
    });
  });
}
export function lateNight(w: World) {
  const { t, spot, dot, line, disc, fade } = w;
  const x = spot(0.16),
    y = ground(x);
  fade(ease(t, 0, 0.1) - ease(t, 0.88, 1), () => {
    dot(x - 17, y - 18, "#292547", 34, 18);
    for (let i = 0; i < 10; i++) dot(x - 2 * i, y - 28 + i, "#49416c", 1 + 4 * i);
    dot(x - 11, y - 15, t > 0.7 ? "#3c57c5" : "#e7a050", 22, 13);
    dot(x + 2, y - 13, ink, 8, 7);
    dot(x + 3, y - 12, t > 0.7 ? "#295bff" : cyan, 6, 5);
    disc(x - 5, y - 10, 3, ink);
    dot(x - 7, y - 7, ink, 5, 5);
    line(x - 4, y - 6, x + 2, y - 5 + (t < 0.62 ? Math.sin(100 * t) : 0), ink);
    fade(arc(phase(t, 0.55, 0.68)), () => w.star(x + 6, y - 12, snow, 5));
    for (let i = 0; i < 5; i++) {
      const u = phase(t, 0.6 + i * 0.025, 0.8 + i * 0.025);
      fade(arc(u), () => disc(x + 5 + Math.sin(i + u * 5) * 3, y - 13 - u * 24, 3, lilac));
    }
  });
}
