import { person, tableau } from "./cast";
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

function wheels(w: World, a: number, b: number, r: number, rim: string) {
  for (const d of [-1, 1]) {
    const x = a + d * 17;
    w.disc(x, b - r, r + 1, ink);
    w.disc(x, b - r, r - 1, rim);
    w.disc(x, b - r, r - 2, ink);
    w.dot(x + 2 * Math.cos(a / r), b - r + 2 * Math.sin(a / r), snow);
  }
}

const kitt = tableau((w, x) => {
  const { t, dot, line, fade } = w;
  const barrier = x - 45;
  for (const d of [-1, 1]) dot(barrier + d * 6, ground(barrier) - 9, lilac, 2, 10);
  dot(barrier - 8, ground(barrier) - 9, snow, 18, 4);
  for (let i = -6; i <= 6; i += 5)
    line(barrier + i, ground(barrier) - 6, barrier + i + 3, ground(barrier) - 9, red);
  const drive = 122 * phase(t, 0.56, 0.83) + Math.max(0, x - w.left - 52) * phase(t, 0.83, 0.99);
  const a = Math.round(x + 27 + (w.right - x + 10) * (1 - ease(t, 0, 0.24)) - drive);
  const jump = arc(phase(x + 27 - a, 24, 122));
  const b = ground(a) - 33 * jump;
  w.shadow(a, 26);
  dot(a - 29, b - 10, ink, 58, 8);
  for (let j = 0; j < 8; j++) {
    dot(a - 13 + j * 2, b - 10 - j, "#515372", 38 - j * 3);
    dot(a - 11 + j * 2, b - 10 - j, ink, 35 - j * 3);
    if (j < 6) dot(a - 8 + j * 2, b - 10 - j, "#7388ac", 18 - j * 2);
  }
  dot(a + 24, b - 14, ink, 2, 6);
  dot(a + 20, b - 14, lilac, 10);
  line(a - 28, b - 10, a - 12, b - 12, lilac);
  dot(a - 27, b - 4, "#373850", 54);
  dot(a - 29, b - 6, gold, 3);
  wheels(w, a, b, 5, lilac);
  const scanner = a - 28 + Math.round(7 + 7 * Math.sin(t * 46));
  dot(a - 29, b - 9, "#64152d", 17, 2);
  fade(0.35, () => w.disc(scanner, b - 9, 4, red));
  dot(scanner - 2, b - 9, "#ff1733", 5, 2);
  dot(scanner, b - 9, snow);
  if (jump > 0)
    for (let j = 0; j < 3; j++)
      dot(a + 28, b - 8 + j * 2, j === 1 ? snow : gold, 8 + jump * 12 + 4 * Math.sin(t * 180 + j));
});

const aTeam = tableau((w, x) => {
  const { t, dot, line, sprite } = w;
  const a = Math.round(
    x + (w.right - x + 35) * (1 - ease(t, 0, 0.21)) - (x - w.left + 35) * ease(t, 0.8, 1),
  );
  const b = ground(a);
  dot(a - 27, b - 19, ink, 56, 16);
  dot(a - 18, b - 29, "#383853", 47, 16);
  dot(a - 17, b - 30, lilac, 46);
  dot(a + 19, b - 32, red, 12, 2);
  for (let i = 0; i < 10; i++) dot(a - 23 + i / 2, b - 18 - i, "#95b0c9", 17 - i / 2);
  dot(a - 17, b - 27, ink, 2, 10);
  dot(a - 28, b - 16, red, 31, 2);
  for (let i = 0; i < 26; i++) dot(a + 3 + i, b - 16 - i * 0.49, red, 2, 3);
  dot(a - 28, b - 12, snow, 5, 3);
  dot(a - 30, b - 7, lilac, 6, 2);
  for (let i = 0; i < 4; i++) dot(a - 17 + i * 4, b - 32, gold, 3, 2);
  wheels(w, a, b, 6, red);
  const open = ease(t, 0.21, 0.26) - ease(t, 0.75, 0.8);
  if (open > 0) dot(a - 3, b - 26, ink, 15 * open, 21);
  for (const [i, coat] of [lilac, "#878a53", snow, "#79452d"].entries()) {
    const out =
      ease(t, 0.25 + i * 0.03, 0.39 + i * 0.03) - ease(t, 0.61 + i * 0.02, 0.69 + i * 0.02);
    if (out <= 0) continue;
    const px = x + 4 + (i * 19 - 33) * out;
    const py = b - 5 + (ground(px) - b + 7) * out - 5 * arc(out);
    const h = person(w, px, py, coat, { walk: out < 1, grey: i === 2 });
    if (i === 0) sprite(".nnnnn/nnnnnnn/n.....n", px, h - 3);
    if (i === 1) sprite(".ggggg/ggggggggg", px + 1, h - 5);
    if (i === 2) {
      dot(px + 3, h - 2, "#a75b40", 4);
      dot(px + 6, h - 2, red);
    }
    if (i === 3)
      sprite(
        "...kkk../...kkk../.nnnnnnn/.nnnnnkn/.nnnnnnn/.kkkkkkk/..kkkkk./.o....o./..o..o../...oo...",
        px,
        h + 3,
      );
    const wave = arc(phase(t, 0.48, 0.61));
    const hand = px + 6 + wave * 3 * Math.sin(t * 124 + i);
    line(px + 2, h, hand, h + 4 - 13 * wave, coat);
    dot(hand, h + 3 - 13 * wave, i === 3 ? "#a45542" : snow, 2, 2);
  }
});

const fletcher = tableau((w, x, y) => {
  const { t, line, dot, disc, sprite, star } = w;
  const desk = x + 43;
  dot(desk - 11, y - 9, "#b86e42", 23, 3);
  for (const d of [-1, 1]) dot(desk + d * 9, y - 6, "#80453e", 2, 7);
  const write = phase(t, 0.73, 0.94);
  dot(desk - 5, y - 17 - 8 * write, snow, 11, 7 + 8 * write);
  for (let i = 0; i < 4 * write; i++) dot(desk - 4, y - 15 - 2 * i, ink, 8);
  sprite("..sssssssss../.dkkkkkkkkkd./.dwswswswswd./ddddddddddddd", desk, y - 9);
  const chalk = x - 35;
  disc(chalk - 10, y - 4, 4, snow);
  disc(chalk - 10, y - 4, 3, ink);
  for (const d of [-1, 1]) {
    line(chalk - 6, y - 4 + d * 2, chalk + 4, y - 4 + d * 2, snow);
    line(chalk - 4, y - 4 + d * 2, chalk - 7, y - 4 + 7 * d, snow);
    line(chalk + 4, y - 4 + d * 2, chalk + 11, y - 4 + 4 * d, snow);
  }
  for (let i = 0; i < 5; i++) {
    const a = x - 21 + i * 5,
      b = y - 1 - (i % 2) * 4;
    dot(a, b, gold, 3, 2);
    dot(a, b - 2, gold, 2);
  }
  const clue = x + 10;
  const inspect = ease(t, 0.28, 0.38) - ease(t, 0.5, 0.58);
  const a = x - 62 + 58 * ease(t, 0.04, 0.31) + 36 * ease(t, 0.56, 0.73);
  const h = person(w, a, y, "#573f81", {
    walk: t < 0.31 || (t > 0.56 && t < 0.73),
    lean: 3 * inspect,
    seat: inspect,
  });
  sprite(
    "..ooooo../.owwoooo./ooooonoo./oonwwwkw./.owwwwww./..owwww../.ppp.ppp.",
    a + 3 * inspect,
    h + 1,
  );
  if (inspect > 0) {
    // Put the magnifier over the evidence, keeping Jessica's face clear.
    const ly = y - 6;
    w.fade(inspect, () => {
      line(a + 3, h, clue - 6, ly - 3, snow);
      for (let j = 0; j < 3; j++) line(clue - 10, ly - 5 + j, clue - 5, ly + j, gold);
      disc(clue, ly, 8, snow);
      disc(clue, ly, 7, "#275574");
      dot(clue + 2, ly - 5, cyan, 3);
    });
  }
  sprite(
    inspect > 0.65
      ? ".rrr......./rr.rr....../r...rrrrrrr/rr.rr..r.r./.rrr...r.r."
      : "rr..../r.rrrr/rr.r.r",
    clue,
    y - 4,
  );
  if (t > 0.4 && t < 0.55) {
    star(clue + 8, y - 15, gold);
    sprite("ooo/ooo/ooo/.o./.../.w.", a, h - 12);
  }
  if (t >= 0.73) {
    for (const d of [-1, 1]) line(a + d, h, desk - 5 + d, y - 11 + d * Math.sin(155 * t), pink);
  }
  if (write > 0.8) star(desk + 8, y - 25, gold);
});

const smurfs = tableau((w, x) => {
  const { t, dot, line, sprite, disc, fade } = w;
  for (const d of [-1, 1]) {
    const a = x + d * 35,
      b = ground(a);
    dot(a - 12, b - 18, snow, 25, 18);
    dot(a - 10, b - 32, lilac, 4, 10);
    for (let i = 0; i < 15; i++) {
      const radius = Math.round(17 * Math.sqrt(1 - (i / 15) ** 2));
      dot(a - radius, b - 15 - i, d < 0 ? pink : red, 2 * radius + 1);
    }
    for (const j of [-1, 0, 1]) disc(a + j * 10, b - 25 + 6 * Math.abs(j), 3, snow);
    dot(a + 3, b - 11, "#885432", 8, 8);
    dot(a + 4, b - 10, cyan, 6, 6);
    dot(a + 6, b - 10, snow, 1, 6);
    dot(a - 9, b - 11, ink, 9, 11);
    dot(a - 9, b - 11, "#a25735", 9 * (1 - ease(t, 0.07, 0.14)), 11);
  }
  const chase = ease(t, 0.35, 0.72);
  for (let i = 0; i < 5; i++) {
    const p = ease(t, 0.1 + i * 0.035, 0.32 + i * 0.035);
    const start = x + (i % 2 ? 35 : -35) - 5;
    const a = start + (x - 21 + i * 11 - start) * p + chase * 56;
    const b = ground(a) - 4 * Math.abs(Math.sin(a * 0.37)) - arc(phase(t, 0.69, 0.8)) * 4;
    fade(p, () => {
      sprite(
        i === 0
          ? "..rrrrr/.rr..rr/rrrrr../ttwwkt./wtttttt/.wwww../..ttt../..rrr.."
          : "..wwwww/.ww..ww/wwwww../ttwwkt./ttttttt/.tttt../..www..",
        a,
        b - 2,
      );
      for (const d of [-1, 1])
        dot(a + d * 2, b - 2 + Math.sin(a * 0.5) * d, i === 0 ? red : snow, 3, 2);
      if (i === 2) dot(a - 3, b - 7, gold, 2, 5);
    });
  }
  const a = x - 89 + 109 * chase,
    b = ground(a);
  const swing = ease(t, 0.56, 0.7);
  const fall = ease(t, 0.69, 0.76);
  fade(ease(t, 0.26, 0.36), () => {
    for (const d of [-1, 1]) {
      const foot = a + d * 5 * Math.sin(a * 0.42) - 6 * fall;
      dot(foot, b - 3, red, 5, 3);
      line(foot, b - 3, a, b - 10, ink);
    }
    const h = b - 3 + fall * 4;
    for (let i = 0; i < 14; i++) dot(a - 8 + i * 0.6, h - i, ink, 14 - i * 0.4);
    sprite(
      "..koooo.../.kkoowk.../kkkoowkooo/kkkoookooo/.kkoorro../..koooo...",
      a + 5,
      h - 13 + 5 * fall,
    );
    const nx = a + 16 + 7 * Math.sin(swing * Math.PI) - 18 * fall;
    const ny = b - 32 + 27 * swing - 10 * fall;
    line(a + 4, h - 11, nx, ny, gold);
    disc(nx, ny, 8, lilac);
    disc(nx, ny, 7, ink);
    for (let i = -5; i <= 5; i += 3) {
      line(nx + i, ny - 5, nx + i, ny + 6, snow);
      line(nx - 5, ny + i, nx + 5, ny + i, lilac);
    }
    if (fall === 1)
      for (let i = 0; i < 3; i++)
        w.star(a + 10 * Math.cos(40 * t + i * 2), b - 28 + 2 * Math.sin(40 * t + i * 2), gold, 1);
  });
});

const roboCop = tableau((w, x) => {
  const { t, line, dot, sprite, fade } = w;
  const a = x - 61 + 52 * ease(t, 0.03, 0.39) + 81 * ease(t, 0.7, 1);
  const b = ground(a);
  const target = x + 41 + 100 * ease(t, 0.62, 0.95);
  const floor = ground(target);
  const h = person(w, target, floor, "#782c46", { walk: t > 0.62, face: t > 0.62 ? 1 : -1 });
  dot(target - 3, h - 6, ink, 7, 2);
  dot(target - 3, h - 3, ink, 7, 2);
  dot(target, h - 3, snow);
  w.disc(target + 5, h + 4, 4, gold);
  dot(target + 4, h - 1, ink, 3);
  const step = Math.cos((a - x + 9) * 0.35);
  w.shadow(a, 8);
  for (const d of [-1, 1]) {
    const foot = a + d * step * 4;
    for (let j = -2; j < 2; j++) line(a + d * 2 + j, b - 12, foot + j, b - 2, j > 0 ? snow : lilac);
    dot(foot - 2, b - 3, ink, 6, 3);
    dot(foot - 2, b - 6, "#6786b4", 4, 2);
  }
  sprite(
    "....sswww..../...sswwwws.../...sssssss.../...kkkkkkk.../...bssssss.../....kkwoo..../....kkkkk..../.ssskkkkssss./swwscssssscws/ssbsssssssbss/ksbssssswwbsk/kkbsssssssbkk/..bbssssbb.../...kkkkkkk.../...bbbbbbb.../...kkkkkkk...",
    a,
    b - 10,
  );
  for (const d of [-1, 1]) {
    const hand = a + d * 6 + step * 3;
    line(a + d * 6, b - 16, hand, b - 9, lilac);
    dot(hand - 1, b - 11, ink, 3, 4);
  }
  const lock = ease(t, 0.35, 0.57);
  const scan = a + 8 + (target - a - 8) * lock;
  fade(ease(t, 0.33, 0.39) - ease(t, 0.64, 0.73), () => {
    line(a + 3, b - 23, scan, floor - 11, red);
    for (const d of [-1, 1])
      for (const j of [-1, 1]) {
        const u = scan + d * 10,
          v = floor - 11 + j * 12;
        line(u, v, u - d * 5, v, red);
        line(u, v, u, v - j * 5, red);
      }
    if (lock === 1) w.star(target, floor - 25, red);
  });
});

export const television = { kitt, aTeam, fletcher, smurfs, roboCop };
