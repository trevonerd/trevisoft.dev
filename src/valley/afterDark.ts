import { person, tableau } from "./cast";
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

const greyVisitor = tableau((w, x) => {
  const { t, dot, line, sprite, star } = w;
  const sneak = ease(t, 0.03, 0.21),
    walk = ease(t, 0.4, 0.67);
  const flee = phase(t, 0.75, 0.94);
  const a = x - 57 + 25 * sneak + 45 * walk - (x - w.left + 30) * flee * flee;
  const panic = arc(phase(t, 0.68, 0.78));
  const moving = (sneak > 0 && sneak < 1) || (walk > 0 && walk < 1) || flee > 0;
  const stride = moving ? Math.sin(a * (flee ? 0.34 : 0.65)) : 0;
  const b = ground(a) - 9 * panic - Math.abs(stride) * (flee ? 3 : 1);
  const head = a + (flee ? -5 : 1);
  const grey = "#b8c2c7";
  w.shadow(a);
  for (const d of [-1, 1]) {
    const foot = a + d * (1 + stride * (flee ? 6 : 3));
    const knee = a + d * stride * 2 + (flee ? -3 : 1);
    line(a, b - 8, knee, b - 5, grey);
    line(knee, b - 5, foot, b - 1, grey);
    dot(foot - 1, b - 1, grey, 3);
    const hand = a + d * 5 - stride * 2;
    line(head, b - 13, hand, b - 7 - 13 * panic - (flee ? 6 : 0), grey);
  }
  for (let i = -1; i <= 1; i++) line(a + i, b - 7, head + i, b - 14, grey);
  const look =
    ease(t, 0.2, 0.24) - 2 * ease(t, 0.28, 0.32) + 2 * ease(t, 0.36, 0.4) - 2 * ease(t, 0.73, 0.76);
  const face = head + look * 2;
  for (let j = 0; j < 12; j++) {
    const r = [3, 5, 6, 6, 6, 6, 6, 5, 4, 3, 2, 1][j] ?? 0;
    dot(head - r, b - 25 + j, grey, 2 * r + 1);
    dot(head - r, b - 25 + j, "#78859c");
  }
  for (const d of [-1, 1]) {
    const eye = face + d * 3;
    dot(eye - 1, b - 21, "#020312", 3, 3);
    dot(eye - d, b - 18, "#020312", 2);
    dot(eye, b - 21, snow);
  }
  dot(face - 1, b - 16, ink, 2);
  if (t > 0.56) {
    const approach = ease(t, 0.56, 0.69);
    const human = x + 86 - 49 * approach;
    const h = person(w, human, ground(human), gold, { face: -1, walk: approach < 1 });
    line(human - 1, h, human - 9, h - 2, snow);
    if (approach === 1) sprite("ooo/ooo/.o./.o./.../.w.", human, h - 9);
  }
  if (panic > 0) star(a - 10, b - 25, gold);
  if (flee > 0)
    for (let i = 0; i < 5; i++) {
      const p = (flee * 4 + i / 5) % 1;
      dot(a + 9 + p * 20, b - 3 - i * 4, snow, 7 * (1 - p));
    }
});

function lunarCycle(w: World) {
  const { t, fade, disc, dot } = w;
  const x = w.left + Math.round(w.width * 0.43),
    y = -2;
  const p = phase(t, 0.07, 0.93),
    angle = 2 * Math.PI * p;
  const light = (1 - Math.cos(angle)) / 2;
  fade(ease(t, 0, 0.07) - ease(t, 0.93, 1), () => {
    for (let i = 1; i <= 4; i++) fade(0.06 * light, () => disc(x, y, 21 + 2 * i, snow));
    disc(x, y, 21, lilac);
    disc(x, y, 20, snow);
    for (let i = 0; i < 22; i++) {
      const r = 16 * Math.sqrt(noise(i + 41));
      disc(
        x + r * Math.sin(i * 4),
        y + r * Math.cos(i * 4),
        1 + Math.floor(3 * noise(i)),
        i % 3 ? "#dedcf1" : "#c5c6e6",
      );
    }
    // Project the terminator onto each horizontal chord of the lunar disc.
    for (let j = -20; j <= 20; j++) {
      const half = Math.floor(Math.sqrt(400 - j * j));
      const dark = Math.round((2 * half + 1) * (1 - light));
      dot(x + (p < 0.5 ? -half : half + 1 - dark), y + j, "#10132e", dark);
    }
  });
}

const daftPunk = tableau((w, x, y) => {
  const { t, line, dot, sprite, fade } = w;
  const beat = (t * 14.5 * 121.3) / 60;
  const pulse = arc(beat % 1);
  const stage = y - 7;
  for (let j = -10; j <= 10; j++) {
    const r = Math.round(51 * Math.sqrt(1 - (j / 10) ** 2));
    dot(x - r, stage + j + 3, "#473581", r * 2 + 1);
    dot(x - r, stage + j, ink, r * 2 + 1);
  }
  for (let i = 0; i < 64; i++) {
    const theta = (i * Math.PI) / 32;
    const color = i % 2 ? cyan : pink;
    const px = x + 49 * Math.cos(theta),
      py = stage + 9 * Math.sin(theta);
    fade(0.35 + 0.65 * arc((beat + i / 8) % 1), () => dot(px, py, color, 2, 2));
    if (i % 4 === 0) dot(x + 37 * Math.cos(theta), stage + 6 * Math.sin(theta), lilac, 2);
  }
  for (let i = -8; i <= 8; i++) {
    const height = 2 + Math.floor(6 * noise(i + Math.floor(beat)) * pulse);
    for (let j = 0; j < height; j++) dot(x + i * 6, stage - 16 - j * 4, j > 4 ? pink : cyan, 3, 2);
  }
  const angle = 2 * Math.PI * ease(t, 0.22, 0.78);
  const front = Math.sin(angle) > 0 ? 1 : -1;
  for (const side of [-front, front]) {
    const a = x + side * (24 * Math.cos(angle) + 2 * Math.sin(beat * Math.PI));
    const b = stage + side * 7 * Math.sin(angle);
    const step = Math.sin(beat * Math.PI);
    const hip = b - 10 + 2 * pulse;
    const metal = side === 1 ? gold : lilac;
    for (const d of [-1, 1]) {
      const foot = a + d * (3 + step * 2);
      const toe = b - 4 * Math.max(0, d * step);
      for (let j = -1; j < 2; j++) {
        line(a + d * 2 + j, hip, foot + j, toe, j === -1 ? "#63628b" : "#171734");
      }
      dot(foot - 1, toe, metal, 4);
      const elbow = a + d * 8,
        ey = hip - 4 + step * d * 3;
      const up = (Math.floor(beat / 4) % 2 === 0 ? 1 : side) * d;
      for (let j = -1; j <= 1; j++) {
        line(a + d * 4, hip - 7 + j, elbow, ey + j, "#3d3b64");
        line(elbow, ey + j, elbow + 3 * d, ey - 6 * up + j, ink);
      }
      dot(elbow + 3 * d - 1, ey - 6 * up - 1, metal, 3, 3);
    }
    sprite(
      "ssddkkkddss/bkkdkokdkkb/bkkkdddkkkb/.kkkdkdkkk./.bkkkkkkkb./.bkkkkkkkb./.kkkkkkkkk./.dddkdkddd.",
      a,
      hip,
    );
    sprite(
      side === 1
        ? "...ooooo.../..owkkkko../.owkkkkkko./.okkkkkkko./ookkkkkkkoo/ookkkkkkkoo/.okkkkkkko./.ookkkkkoo./..ooooooo.."
        : "...sswww.../..swwwwss../.swwkkksss./.sssssssss./skkkkkkkkks/skkkkkkkkks/.sssssssss./..sskkkss../...sssss...",
      a,
      hip - 8,
    );
    if (beat % 4 < 1) dot(a - 3 + 6 * (beat % 1), hip - 13, snow, 1, 2);
  }
});
export const afterDark = { greyVisitor, lunarCycle, daftPunk };
