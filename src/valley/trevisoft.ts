import { walker } from "./characters";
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
  snow,
  type World,
} from "./pixels";

// The two figures share a ridge, a handhold and finally the same line of sight.
export function family(w: World) {
  const { t, left, width, dot, line, star, sprite, fade } = w;
  const crest = Math.round(left + width * 0.37);
  const hill = (x: number) =>
    Math.min(ground(x), Math.round(ground(crest) - 18 + ((x - crest) / 16) ** 2));
  const approach = ease(t, 0.025, 0.31);
  const dad = crest - 7 - Math.round(80 * (1 - approach)),
    child = dad + 13 - Math.round(4 * ease(t, 0.81, 0.9));
  const sit = ease(t, 0.33, 0.41),
    point = ease(t, 0.47, 0.54) - ease(t, 0.73, 0.81);
  const look = ease(t, 0.55, 0.6),
    settle = ease(t, 0.82, 0.89);
  const meteor = phase(t, 0.61, 0.765);
  fade(ease(t, 0, 0.09) - ease(t, 0.91, 1), () => {
    for (let x = crest - 90; x <= crest + 90; x++) {
      const y = hill(x);
      dot(x, y, ink, 1, 90 - y);
      dot(x, y, "#4f4679");
      if (noise(x) > 0.84) line(x, y, x - 1, y - 2, "#49416c");
    }
    for (let i = 0; i < 33; i++) {
      const x = crest - 75 + noise(i) * 191,
        y = -12 + noise(i + 55) * 40;
      fade(0.55 + 0.35 * Math.sin(30 * t + i), () => dot(x, y, snow));
    }
    const target = crest + 55;
    fade(0.4 + 0.5 * point, () => star(target, 8, gold, 1));
    if (meteor > 0 && meteor < 1) {
      for (let i = 0; i < 15; i++) {
        const u = Math.max(0, meteor - i * 0.018);
        fade(arc(meteor) * (1 - i / 15), () =>
          line(
            target + 63 - 92 * u,
            -12 + 31 * u,
            target + 65 - 92 * u,
            -13 + 31 * u,
            i < 5 ? snow : gold,
          ),
        );
      }
      fade(arc(meteor), () => star(target + 63 - 92 * meteor, -12 + 31 * meteor, snow, 1));
    }
    function figure(x: number, small: boolean) {
      const floor = hill(x),
        h = small ? 5 : 8;
      const stride = approach < 1 ? Math.round(Math.sin(x * 0.65) * 2) : 1;
      const waist = floor - h + Math.round((h - 2) * sit);
      const coat = small ? "#d77b4f" : "#505386";
      const shoulder = waist - (small ? 4 : 7);
      for (const side of [-1, 1]) {
        const foot = x + Math.round(side * stride + sit * 4);
        const knee = x + Math.round(sit * 4 + side * stride * 0.5);
        line(x, waist, knee, waist + Math.round((1 - sit) * 3 - 2 * sit), "#8984b0");
        line(knee, waist + Math.round((1 - sit) * 3 - 2 * sit), foot, hill(foot) - 1, "#8984b0");
        dot(foot, hill(foot) - 1, snow, 2);
      }
      dot(x - 2, shoulder, coat, 5, waist - shoulder + 1);
      dot(x - 2, shoulder, small ? gold : lilac, 1, waist - shoulder);
      if (small) {
        const head = x - Math.round(settle);
        sprite(
          look > 0.5
            ? "..oo.../.rrrrr./rrrrrrr/..wwwkw/..wwww./..www.."
            : "..oo.../.rrrrr./rrrrrrr/..wwwww/..wwkw./..www..",
          head,
          shoulder,
        );
      } else {
        // Dark moustache against the light cheek, with a warm rim on the hair.
        sprite(
          ".nnnnn../nnkkkkn./nkkwwwww/nkwwwkw./nwwwwwww/.wwkkkww/..kkwkkk/..wwwww.",
          x,
          shoulder,
        );
      }
      return shoulder;
    }
    const a = figure(dad, false),
      b = figure(child, true);
    const hand = dad + 7,
      grip = b + 2;
    const release = ease(t, 0.29, 0.35);
    const elbowY = a + 4 - point * 6;
    line(dad + 2, a + 1, dad + 4, elbowY, gold);
    const fingerX = hand + release * (point * 7 - 3);
    const fingerY = grip + (a + 6 - grip) * release - 13 * point;
    line(dad + 4, elbowY, fingerX, fingerY, gold);
    dot(fingerX, fingerY, snow, 2);
    line(child - 2, b + 1, hand + release * (child - 3 - hand), grip, gold);
    if (settle > 0) fade(settle, () => line(dad + 2, a + 2, child - 2, b, lilac));
  });
}

export function constellation(w: World) {
  const { spot, t, star, line, fade } = w;
  const x = spot(0.35),
    y = 14;
  const outline = [
    [0, -5],
    [6, -8],
    [11, -7],
    [19, 0],
    [24, 2],
    [30, 1],
    [26, 6],
    [20, 10],
    [13, 10],
    [7, 8],
    [0, 4],
  ] as const;
  for (const side of [-1, 1]) {
    for (const [i, [dx, dy]] of outline.entries()) {
      const xx = x + side * dx,
        yy = y + dy,
        prev = outline[i - 1];
      const q = phase(t, 0.16 + i * 0.043, 0.21 + i * 0.043);
      if (prev && q > 0)
        fade(1 - ease(t, 0.77, 0.91), () =>
          line(
            x + side * prev[0],
            y + prev[1],
            x + side * (prev[0] + (dx - prev[0]) * q),
            y + prev[1] + (dy - prev[1]) * q,
            side < 0 ? "#ae86ff" : "#82afff",
          ),
        );
      fade(ease(t, 0, 0.14) - ease(t, 0.83, 1), () =>
        star(xx, yy, snow, Math.abs(t - 0.2 - i * 0.043) < 0.035 ? 2 : 1),
      );
    }
  }
}

export function workshop(w: World) {
  const { spot, t, dot, star, fade, sprite, disc } = w;
  const x = spot(0.27),
    y = ground(x),
    pickup = ease(t, 0.2, 0.3),
    enter = ease(t, 0.31, 0.48);
  const person = x - 75 + 34 * pickup + 40 * enter;
  fade(ease(t, 0, 0.06) - ease(t, 0.9, 1), () => {
    dot(x - 10, y - 15, "#393360", 21, 15);
    for (let i = 0; i < 10; i++) dot(x - 2 - i, y - 25 + i, "#9c5770", 5 + 2 * i);
    dot(x + 6, y - 23, ink, 4, 8);
    dot(x - 7, y - 10, ink, 5, 10);
    dot(x + 1, y - 11, "#141633", 8, 7);
    if (t < 0.48) walker(w, person, gold, 1, t > 0.2);
    const fall = phase(t, 0.04, 0.2),
      sx = x - 40,
      sy = ground(sx);
    if (t < 0.455)
      star(sx - 44 * (1 - fall) + 40 * enter, sy - 3 - 69 * (1 - fall ** 2) - 5 * pickup, gold);
    if (t > 0.46 && t < 0.77) {
      dot(x + 1, y - 11, Math.sin(t * 90) > 0 ? gold : snow, 8, 7);
      dot(x + 4, y - 11, ink, 1, 7);
      dot(x + 1, y - 8, ink, 8);
    }
    if (t > 0.72) {
      const flight = phase(t, 0.72, 0.95),
        height = y - 23 - 90 * flight ** 2;
      fade(arc(flight), () => disc(x + 8, y - 24, 4, pink));
      sprite("..p./.ppp/.wcw/.wcw/rwwwr/.ooo./..o.", x + 8, height);
      for (let i = 0; i < 5; i++)
        fade(arc(flight), () =>
          star(x + 8 + Math.sin(i * 2) * flight * 13, height + i * 5, cyan, 1),
        );
    }
  });
}
