import { wolf } from "./characters";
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

export function weather(w: World, flurries: boolean) {
  const { t, left, width, dot, line, fade } = w;
  const strength = ease(t, 0, 0.12) - ease(t, 0.78, 1);
  for (let i = 0; i < width * 0.44; i++) {
    const speed = (flurries ? 3 : 16) * (1 + 0.6 * noise(i + 49));
    const f = (t * speed + noise(i)) % 1;
    const x = Math.floor(
      left + width * noise(i + 92) + (flurries ? 7 * Math.sin(6 * f + i + t * 12) : 12 * (1 - f)),
    );
    const y = -25 + f * (ground(x) + 25);
    fade(strength * (0.35 + 0.65 * noise(i + 1)), () => {
      if (flurries) {
        dot(x, y, snow);
        if (i % 11 === 0 && f < 0.98) dot(x - 1, y, snow, 3);
      } else if (f > 0.96) {
        dot(x - 2, ground(x) - 2, cyan);
        dot(x + 2, ground(x) - 1, cyan);
      } else line(x, y, x + 1, y - 5, lilac);
    });
  }
  for (let x = left; x < left + width; x++) {
    const height = Math.round((1 + noise(x) * 2) * (ease(t, 0.15, 0.7) - ease(t, 0.82, 1)));
    if (flurries && height) dot(x, ground(x) - height, snow, 1, height);
    if (!flurries && noise(x) > 0.85) fade(strength * 0.6, () => dot(x, ground(x), cyan, 2));
  }
}
export function fireworks(w: World) {
  const { t, left, width, dot, line, fade } = w;
  for (let i = 0; i < 7; i++) {
    const start = 0.115 * i,
      launch = phase(t, start, start + 0.073),
      burst = phase(t, start + 0.073, start + 0.235);
    if (!launch || burst === 1) continue;
    const x = left + width * (0.12 + 0.76 * ((i * 0.39 + w.seed) % 1)),
      y = 7 + noise(i + 6) * 17;
    const color = [gold, cyan, pink, snow][i % 4] ?? gold;
    if (!burst) {
      const h = ground(x) + (y - ground(x)) * (1 - (1 - launch) ** 2);
      line(x, h, x, Math.min(ground(x), h + 6), red);
      dot(x, h, snow, 2, 2);
      continue;
    }
    const r = (16 + noise(i) * 13) * (1 - (1 - burst) ** 3);
    for (let k = 0; k < 32; k++) {
      const a = (k * Math.PI) / 16 + i,
        dx = Math.cos(a) * r * (k % 2 ? 0.63 : 1),
        dy = Math.sin(a) * r * (k % 2 ? 0.63 : 1);
      fade((1 - burst ** 2) * (0.72 + 0.28 * Math.sin(k + t * 80)), () => {
        line(
          x + dx * 0.74,
          y + dy * 0.74 + 14 * burst ** 2,
          x + dx,
          y + dy + 14 * burst ** 2,
          color,
        );
        dot(x + dx, y + dy + 14 * burst ** 2, snow);
      });
    }
  }
}
export function perseids(w: World) {
  const { t, left, width, line, fade, dot } = w;
  for (let i = 0; i < 16; i++) {
    const start = noise(i + 1) * 0.84;
    const p = phase(t, start, start + 0.07 + 0.09 * noise(i + 41));
    if (!p || p === 1) continue;
    const x = left + width * noise(i + 4) + 50 - 105 * p,
      y = -20 + noise(i + 65) * 28 + p * 49;
    for (let j = 0; j < 6; j++)
      fade(arc(p) * (1 - j / 6), () =>
        line(x + j * 5, y - j * 2.35, x + (j + 1) * 5, y - (j + 1) * 2.35, i % 3 ? cyan : gold),
      );
    dot(x, y, snow, 2, 1);
  }
}
export function moon(w: World, howl: boolean) {
  const { t, spot, disc, dot, fade } = w;
  const x = spot(0.5) + 35 * t;
  const y = 30 - 27 * Math.sin(t * Math.PI);
  const r = howl ? 13 : 18;
  fade(ease(t, 0, 0.22) - ease(t, 0.76, 1), () => {
    for (let i = 4; i > 0; i--) fade(0.06, () => disc(x, y, r + 3 * i, snow));
    disc(x, y, r, "#b5badf");
    disc(x - 1, y - 1, r - 1, "#e1e2fa");
    disc(x - 2, y - 2, r - 2, snow);
    for (let i = 0; i < 27; i++) {
      const a = 6.28 * noise(i + 9),
        rho = r * 0.78 * Math.sqrt(noise(i + 23)),
        size = Math.floor(1 + noise(i + 7) * r * 0.16);
      const cx = x + Math.sin(a) * rho,
        cy = y + Math.cos(a) * rho;
      disc(cx, cy, size, i % 3 ? "#dddced" : "#c2c6e2");
      dot(cx, cy + size, "#f7f5eb", 2);
    }
  });
  if (howl) wolf(w, spot(0.5) - 22);
}
export function birds(w: World) {
  const { t, left, width, line } = w;
  for (let i = -4; i <= 4; i++) {
    const x = left - 60 + (width + 140) * t - Math.abs(i) * 13;
    const y = 12 + i * 4 + 10 * Math.sin(7 * t + i * 0.35) + 4 * Math.cos(23 * t + i * 0.6);
    const flap = Math.round(3 * Math.sin(t * 126 + i));
    line(x - 4, y - flap, x - 1, y - 1, ink);
    line(x - 1, y - 1, x, y, ink);
    line(x, y, x + 3, y - flap, ink);
  }
}
function gift(w: World, x: number, y: number, i: number) {
  w.dot(x - 4, y - 7, i % 2 ? red : "#3ac39f", 8, 7);
  w.dot(x - 5, y - 7, gold, 10, 2);
  w.dot(x - 1, y - 8, gold, 2, 8);
  w.dot(x - 3, y - 9, pink, 2);
  w.dot(x + 1, y - 9, pink, 2);
}
export function sleigh(w: World) {
  const { t, left, width, sprite, dot, line, fade } = w;
  const pos = (u: number) => left - 64 + (width + 108) * u;
  const height = (u: number) => 11 + 6 * Math.cos(13 * u);
  const x = pos(t),
    y = height(t);
  for (let i = 0; i < 4; i++) {
    const release = (64 + width * (0.12 + i * 0.24)) / (width + 108);
    if (t < release) continue;
    const p = phase(t, release, release + 0.093),
      bx = pos(release) + p * 14;
    const heightNow =
      height(release) +
      (ground(bx) - height(release)) * p * p -
      3 * arc(phase(t, release + 0.093, release + 0.123));
    fade(1 - ease(t, 0.94, 1), () => gift(w, bx, heightNow, i));
  }
  sprite(
    ".........rrr/.......wrrrro/.........www/..nnn....wokw/.nonnn...www/nnnoonn.rrrro/rrrrrrrrrrrrr..o/.rrrrrrrrrrrrro/..ooooooooooo/...o.......o..o/..oooooooooooo",
    x,
    y,
  );
  for (let j = 0; j < 2; j++) {
    const dx = x + 22 + j * 18,
      dy = height(t + 0.022 * (j + 1)) + Math.sin(t * 70 + j) * 2;
    line(j ? dx - 15 : x + 7, j ? height(t + 0.022) - 5 : y - 6, dx + 2, dy - 6, gold);
    sprite(".......o.o/........o/.......nnn/n......nknr/.nnnnnnnn/.nnnnnnn", dx, dy - 3);
    for (const side of [-1, 1])
      line(dx + side * 2, dy - 4, dx + side * (2 + 3 * Math.sin(t * 76 + j)), dy, "#b57b5f");
    dot(dx + 5, dy - 6, red, 2);
  }
}
export function helicopter(w: World) {
  const { left, width, t, line, dot, sprite } = w;
  const x =
    left - 20 + (width * 0.46 + 20) * ease(t, 0, 0.36) + (width * 0.54 + 20) * ease(t, 0.64, 1);
  const y = 14 + 22 * Math.sin(t * Math.PI) + Math.sin(42 * t);
  const rotor = 14 * Math.cos(t * 155);
  const beam = arc(phase(t, 0.26, 0.74));
  if (beam) {
    const end = x + Math.sin(t * 27) * 21;
    w.fade(0.31 * beam, () => {
      for (let i = 0; i < ground(end) - y; i++) {
        const u = i / (ground(end) - y);
        dot(x + (end - x - 8) * u, y + i, snow, 1 + 16 * u);
      }
    });
  }
  sprite(
    "...........k/.........rrrrr/r.......rrrccct/rrrrrrrrrrrccctt/r.......rrrrrrro/.........k...k/........kkkkkkkk",
    x,
    y,
  );
  line(x + 3 - rotor, y - 8, x + 3 + rotor, y - 8, ink);
  line(x - 7, y - 4 - 3 * Math.sin(t * 166), x - 7, y - 4 + 3 * Math.sin(t * 166), snow);
}
export function delivery(w: World) {
  const { t, spot, dot, line, fade } = w;
  const p = ease(t, 0.02, 0.72),
    x = spot(0.07) + Math.sin(t * 20) * (1 - p) * 25;
  const y = -8 + p * (ground(x) + 8);
  fade(1 - ease(t, 0.88, 1), () => {
    const collapse = ease(t, 0.72, 0.84);
    const canopy = x + collapse * 17;
    fade(1 - ease(t, 0.84, 0.9), () => {
      for (const side of [-1, 1]) line(x, y - 8, canopy + side * 13, y - 23 * (1 - collapse), snow);
      for (let i = -13; i <= 13; i++) {
        const h = (1 - collapse) * Math.sqrt(169 - i * i);
        dot(
          canopy + i,
          Math.min(ground(canopy + i) - 1, y - 23 * (1 - collapse) - 1) - h,
          Math.abs(i) < 5 ? snow : red,
          1,
          h + 1,
        );
      }
    });
    gift(w, x, y, 1);
  });
}
