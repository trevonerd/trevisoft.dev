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
  red,
  snow,
  type World,
} from "./pixels";

export type Story = (w: World) => void;
export function tableau(draw: (w: World, x: number, y: number) => void): Story {
  return (w) => {
    const x = Math.round(w.left + w.width * (0.29 + w.seed * 0.22));
    w.fade(ease(w.t, 0, 0.065) - ease(w.t, 0.92, 1), () => draw(w, x, ground(x)));
  };
}
type Pose = {
  face?: number;
  walk?: boolean;
  seat?: number;
  kid?: boolean;
  dad?: boolean;
  lean?: number;
  grey?: boolean;
  stride?: number;
};
export function person(
  w: World,
  x: number,
  y: number,
  coat: string,
  {
    face = 1,
    walk = false,
    seat = 0,
    kid = false,
    dad = false,
    lean = 0,
    grey = false,
    stride = x,
  }: Pose = {},
) {
  const { line, dot, sprite } = w;
  const leg = kid ? 5 : 7;
  const step = walk ? Math.sin(stride * 0.62) * 2 : 1;
  const waist = y - leg + seat * 3;
  const shoulder = waist - (kid ? 4 : 6);
  const head = x + lean;
  for (const d of [-1, 1]) {
    const foot = x + d * step + seat * 4 * face;
    const knee = x + d * step * 0.5 + seat * 4 * face;
    const ky = waist + leg * 0.5 - 5 * seat;
    const toe = y - 1 - (walk && d * Math.cos(stride * 0.62) > 0.55 ? 1 : 0);
    line(x, waist, knee, ky, "#9694c8");
    line(knee, ky, foot, toe, "#9694c8");
    dot(foot, toe, snow, 2);
  }
  for (let i = -2; i <= 2; i++)
    line(x + i, waist, head + i, shoulder, i === -face * 2 ? lilac : coat);
  line(head - face * 2, shoulder + 1, x - face * 2 - (walk ? step : 0), waist, snow);
  if (dad)
    sprite(
      ".nnnnn../nnkkkkn./nkkwwwww/nkwwwkw./nwwwwwww/.wwkkkww/..kkwkkk/..wwwww.",
      head,
      shoulder,
      face,
    );
  else if (kid) sprite("..oo.../.rrrrr./rrrrrrr/..wwwww/..wwkw./..www..", head, shoulder, face);
  else {
    dot(head - 2, shoulder - 5, snow, 6, 5);
    dot(head + 2 * face, shoulder - 3, ink);
    dot(head - 2, shoulder - 6, grey ? snow : "#bb6541", 6, 2);
    dot(head - 2 * face, shoulder - 5, grey ? lilac : "#bb6541", 2, 3);
  }
  return shoulder;
}
export function burst(w: World, x: number, y: number, p: number, color: string, r = 14) {
  if (p <= 0 || p >= 1) return;
  w.fade(1 - p * p, () => {
    for (let j = 0; j < 20; j++) {
      const a = (j * Math.PI) / 10,
        dist = (1 - (1 - p) ** 3) * r * (0.58 + noise(j) * 0.42);
      const dx = dist * Math.cos(a),
        dy = dist * Math.sin(a);
      w.line(
        x + dx * 0.7,
        y + dy * 0.7 + p * p * 8,
        x + dx,
        y + dy + p * p * 8,
        j % 3 ? color : snow,
      );
    }
  });
}
export function smoke(w: World, x: number, y: number, p: number) {
  for (let i = 0; i < 6; i++) {
    const u = phase(p, i * 0.07, 0.62 + i * 0.07);
    w.fade(0.7 * arc(u), () => w.disc(x + 5 * Math.sin(i + 3 * u), y - u * 24, 1 + 4 * u, lilac));
  }
}
export function monitor(w: World, x: number, y: number, screen = cyan) {
  w.dot(x - 10, y - 17, lilac, 21, 15);
  w.dot(x - 9, y - 16, ink, 19, 13);
  w.dot(x - 8, y - 15, screen, 17, 11);
  w.dot(x - 12, y - 2, "#494274", 25, 2);
  w.dot(x + 7, y - 2, gold, 2);
}
export function swingSeat(w: World, x: number, y: number, angle: number) {
  const sx = x + 23 * Math.sin(angle),
    sy = y - 31 + 23 * Math.cos(angle);
  for (const d of [-1, 1]) {
    w.line(x + d * 16, y - 1, x + d * 10, y - 32, "#85678b");
    w.line(x + d * 10, y - 32, sx + d * 5, sy, lilac);
  }
  w.dot(x - 11, y - 33, "#9f7084", 23, 2);
  w.dot(sx - 6, sy, gold, 13, 2);
  person(w, sx, sy + 2, red, { kid: true, seat: 1, lean: -Math.sin(angle) * 2 });
  return { sx, sy };
}
