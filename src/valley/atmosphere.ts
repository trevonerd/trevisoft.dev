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

export function aurora(w: World) {
  const { t, left, right, dot, fade } = w;
  fade(arc(t), () => {
    for (let x = left; x < right; x += 2) {
      const y = 15 + 11 * Math.sin(x * 0.036 + t * 8) + 5 * Math.cos(x * 0.071 - t * 10);
      const h = 12 + 9 * noise(x) + 8 * Math.cos(x * 0.05 + t * 9);
      for (let i = 0; i < 8; i++) {
        const a = i / 8;
        fade((1 - a) ** 2 * 0.56, () =>
          dot(x, y - h * a, i < 2 ? "#63ffc7" : i < 5 ? cyan : "#ab90ff", 2, h / 8 + 1),
        );
      }
    }
  });
}
export function storm(w: World) {
  const { t, dot, left, width, disc, fade, line, spot } = w;
  const mass = ease(t, 0, 0.2) - ease(t, 0.51, 0.73);
  fade(mass * 0.72, () => {
    for (let i = 0; i < 40; i++)
      disc(
        left + width * (i / 35 - 0.1) + t * 53,
        noise(i) * 8 - 7,
        14 + noise(i + 4) * 8,
        "#282b55",
      );
  });
  for (const start of [0.23, 0.43]) {
    const bolt = phase(t, start, start + 0.08);
    const x = spot(start);
    fade(arc(bolt), () => {
      for (let j = 0; j < 7; j++)
        line(x + noise(j) * 14, 6 + j * 5, x + noise(j + 1) * 14, 11 + j * 5, snow);
      line(x + noise(4) * 14, 26, x + 21, 32, cyan);
    });
  }
  fade(ease(t, 0.6, 0.77) - ease(t, 0.86, 1), () => {
    const cx = spot(0.14),
      cy = 58;
    for (const [i, c] of [red, gold, snow, "#72efbc", cyan, lilac].entries()) {
      for (let j = 0; j < 180; j++) {
        const angle = (Math.PI * j) / 180;
        dot(cx + (52 - i * 2) * Math.cos(angle), cy - (52 - i * 2) * Math.sin(angle), c, 2, 2);
      }
    }
  });
}
export function drizzle(w: World) {
  w.fade(ease(w.t, 0.1, 0.24) - ease(w.t, 0.52, 0.7), () => weather(w, false));
}
export function mist(w: World) {
  const { t, left, width, fade, dot, spot } = w;
  for (let j = 0; j < 5; j++) {
    const progress = phase(t, j * 0.045, 0.8 + j * 0.045);
    fade(0.17 * arc(progress), () => {
      for (let i = 0; i < width; i += 2) {
        const x = left + i,
          y = 42 + 7 * j + 4 * Math.sin(x * 0.06 - t * 10 + j);
        dot(x, y, lilac, 2, 10 + 6 * Math.cos(x * 0.036 - t * 7 + j));
      }
    });
  }
  const x = spot(0.26),
    y = ground(x) - 10;
  const blink = 1 - arc(phase(t, 0.46, 0.49));
  fade(ease(t, 0.28, 0.36) - ease(t, 0.58, 0.67), () => {
    for (const a of [-3, 3]) {
      dot(x + a, y, gold, 3, 2 * blink);
      dot(x + a + 1, y, ink, 1, 2 * blink);
    }
  });
}
export function seasons(w: World) {
  const { t, left, width, dot, disc, line, fade } = w;
  for (const frac of [0.19, 0.33, 0.62, 0.9]) {
    const x = left + width * frac,
      y = ground(x);
    fade(ease(t, 0, 0.1) - ease(t, 0.91, 1), () => {
      dot(x - 1, y - 22, "#824841", 3, 22);
      for (let i = 0; i < 13; i++) {
        const a = x - 9 + noise(i) * 18,
          b = y - 14 - noise(i + 1) * 16;
        line(x, y - 10, a, b, "#995653");
        const drop = phase(t, 0.25 + i * 0.013, 0.46 + i * 0.013);
        const spring = ease(t, 0.66 + i * 0.008, 0.78 + i * 0.008);
        const r = Math.round(4 * (1 - drop + spring));
        if (r > 0)
          disc(
            a,
            b,
            r,
            spring > 0 ? "#77ce91" : t > 0.13 + i * 0.009 ? (i % 2 ? red : gold) : "#429477",
          );
        if (drop > 0 && drop < 1)
          dot(a + Math.sin(30 * t + i) * 5, b + drop * (y - b - 2), gold, 2, 2);
        fade(ease(t, 0.48, 0.56) - ease(t, 0.62, 0.73), () => {
          dot(a - 2, b - 1, snow, 5, 2);
          dot(x - 12, y - 2, snow, 25, 2);
        });
        if (spring > 0.65) dot(a, b, pink, 2, 2);
      }
    });
  }
}
export function eclipse(w: World) {
  const { t, disc, spot, fade } = w;
  const x = spot(0.19),
    y = 10;
  fade(ease(t, 0, 0.13) - ease(t, 0.82, 1), () => {
    for (let r = 23; r > 13; r -= 2) fade(0.14, () => disc(x, y, r, gold));
    disc(x, y, 14, snow);
    const dx = -38 + 38 * ease(t, 0.1, 0.44) + 38 * ease(t, 0.56, 0.91);
    fade(ease(t, 0.09, 0.22) - ease(t, 0.77, 0.91), () => disc(x + dx, y, 13, ink));
  });
}
export function giant(w: World) {
  const { left, width, t, fade, dot, disc } = w;
  const cx = left + width * 0.34;
  const awake = ease(t, 0.1, 0.29) - ease(t, 0.7, 0.9);
  const blink = 1 - arc(phase(t, 0.32, 0.38));
  // The face belongs to the central peak, just below the tree line.
  const cy = 51;
  fade(awake, () => {
    for (const side of [-1, 1]) {
      const x = cx + side * 9;
      dot(x - 4, cy, lilac, 9, 1);
      const h = Math.round(5 * awake * blink);
      dot(x - 3, cy - h, snow, 7, h);
      dot(x + Math.sin(t * 21) * 2 - 1, cy - h, ink, 2, h);
    }
    const yawn = arc(phase(t, 0.42, 0.76));
    if (yawn > 0) disc(cx, cy + 6, Math.round(yawn * 5), ink);
    for (let i = 0; i < 7; i++) {
      const p = phase(t, 0.49 + i * 0.016, 0.68 + i * 0.016);
      if (p > 0 && p < 1)
        dot(cx + 17 * (i % 2 ? 1 : -1) * (1 + p), cy + p * p * (75 - cy), lilac, 2, 2);
    }
  });
}
