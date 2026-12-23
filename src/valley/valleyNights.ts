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
  red,
  snow,
  type World,
} from "./pixels";

export const disco = tableau((w, x, y) => {
  const { t, dot, line, disc, star, fade } = w;
  const beat = t * 29,
    a = beat * Math.PI,
    power = ease(t, 0.06, 0.19) - ease(t, 0.81, 0.94);
  // Build the stage above the highest point of this particular stretch of hillside.
  let floor = y;
  for (let i = -48; i <= 48; i++) floor = Math.min(floor, ground(x + i) - 3);
  for (let i = -48; i <= 48; i++) dot(x + i, floor, ink, 1, ground(x + i) - floor + 1);
  dot(x - 48, floor - 45, "#21183e", 97, 45);
  dot(x - 48, floor - 46, lilac, 97);
  line(x, floor - 45, x, floor - 39, snow);
  disc(x, floor - 37, 5, "#5a6795");
  for (let i = -3; i < 5; i += 2)
    for (let j = -4; j <= 4; j += 2) {
      if (i * i + j * j > 20) continue;
      dot(
        x + j,
        floor - 37 + i,
        [cyan, snow, lilac, pink][Math.floor(beat + j / 2 + 2) % 4] ?? cyan,
        2,
      );
    }
  for (const d of [-1, 1]) {
    const lamp = x + d * 39;
    dot(lamp - 3, floor - 45, ink, 7, 5);
    fade(power * 0.19, () => {
      const end = x + d * 18 + Math.sin(a * 0.28 + d) * 20;
      for (let j = 0; j < 35; j++) {
        const spread = Math.round(j * 0.26);
        dot(
          lamp + ((end - lamp) * j) / 35 - spread,
          floor - 40 + j,
          d > 0 ? pink : cyan,
          spread * 2 + 2,
        );
      }
    });
    dot(lamp - 6, floor - 22, ink, 13, 22);
    for (const dy of [-16, -6]) {
      disc(lamp, floor + dy, 4, "#58447e");
      disc(lamp, floor + dy, 2 + Math.round(power * Math.abs(Math.sin(a))), d > 0 ? pink : cyan);
      disc(lamp, floor + dy, 1, ink);
    }
    for (let i = 1; i <= 5; i++) dot(x + d * (i * 6 + 5), floor - 43, i % 2 ? pink : cyan, 3, 2);
  }
  dot(x - 48, floor, "#675a9a", 97);
  for (let i = 0; i < 16; i++) dot(x - 47 + i * 6, floor + 1, i % 2 ? pink : cyan, 4);
  const bob = Math.round(power * Math.abs(Math.sin(a)) * 2);
  const dj = floor - 8 - bob;
  person(w, x, dj, snow, {});
  dot(x - 4, dj - 20, ink, 9, 2);
  for (const d of [-1, 1]) {
    dot(x + d * 4 - 1, dj - 18, cyan, 3, 4);
    const cue = d === -1 ? ease(Math.sin(a * 0.22), 0.2, 0.65) : 0;
    line(x + d * 2, dj - 12, x + d * 6, dj - 9, snow);
    line(
      x + d * 6,
      dj - 9,
      x + d * (5 * cue + (1 - cue) * (9 + Math.sin(a) * 2)),
      (dj - 16) * cue + (floor - 13) * (1 - cue),
      gold,
    );
  }
  dot(x - 18, floor - 13, ink, 37, 13);
  dot(x - 18, floor - 12, lilac, 37);
  for (const d of [-1, 1]) {
    dot(x + d * 10 - 4, floor - 14, "#554f80", 9, 2);
    dot(x + d * 10 + 3 * Math.sin(a), floor - 14, snow, 2);
  }
  for (let j = -7; j <= 7; j++) {
    const h = 1 + Math.round(power * (2 + 5 * Math.abs(Math.sin(a + j * 0.7))));
    dot(x + 2 * j, floor - 2 - h, j % 2 ? cyan : pink, 1, h);
  }
  for (let i = 0; i < 6; i++) {
    const d = i < 3 ? -1 : 1;
    const step = Math.sin(a + i * 2);
    const dx = x + d * (12 + (i % 3) * 10) + Math.round(step * power);
    const feet = floor;
    const jump = power * Math.max(0, Math.sin(a + i)) * 3;
    const s = person(w, dx, feet - jump, [pink, cyan, gold][i % 3] ?? snow, {
      face: -d,
      lean: step * power,
    });
    for (const side of [-1, 1]) {
      const arm = power * (6 + 5 * Math.sin(a + side + i));
      line(dx + side * 2, s + 1, dx + side * 5, s + 4 - arm, snow);
    }
  }
  fade(power, () => star(x + Math.sin(a * 0.4) * 3, floor - 39, snow, 2));
});

export function ghostShip(w: World) {
  const { t, left, width, line, dot, disc, fade, sprite, star } = w;
  const sail = phase(t, 0.02, 0.94);
  const x = Math.round(left - 50 + (width * 0.87 + 50) * sail);
  const y = Math.round(26 + 4 * Math.sin(t * 23) - 6 * ease(t, 0.72, 0.95));
  const mist = "#75ebca",
    shade = "#173b58";
  const visible = ease(t, 0.015, 0.16) - ease(t, 0.75, 0.93);
  for (let i = 0; i < 45; i++) {
    const u = (noise(i) + t * 2) % 1;
    fade(0.55 * arc(u) * (ease(t, 0, 0.2) - ease(t, 0.79, 1)), () => {
      const dx = x - 16 - u * 94,
        dy = y + 9 + 7 * Math.sin(i + u * 5) - u * 10;
      dot(dx, dy, mist, 2 + 6 * noise(i));
      if (i % 6 === 0) star(dx, dy - 5, cyan, 1);
    });
  }
  fade(0.88 * visible, () => {
    for (let j = 0; j < 13; j++) {
      const cut = Math.floor(j * j * 0.065);
      dot(x - 38 + cut, y + j, j === 12 ? mist : shade, 78 - cut * 2 - j);
    }
    line(x - 39, y, x + 40, y, cyan);
    line(x + 34, y + 3, x + 49, y - 10, mist);
    for (let j = -30; j < 31; j += 7) disc(x + j, y + 6, 1, cyan);
    for (const [offset, height] of [
      [-8, 43],
      [18, 33],
    ] as const) {
      const mast = x + offset;
      line(mast, y - 1, mast, y - height, mist);
      line(mast - 11, y - height + 8, mast + 11, y - height + 8, snow);
      line(mast, y - height + 2, mast + 21, y - 1, mist);
      for (let j = 0; j < height - 15; j++) {
        const wind = arc(j / (height - 15));
        const start = mast - 10 + 4 * wind;
        dot(
          start,
          y - height + 9 + j,
          j === 0 ? cyan : "#4b9f9e",
          19 + Math.sin(t * 42 + j * 0.6) * 2,
        );
        dot(start, y - height + 9 + j, cyan);
      }
    }
    sprite(".wwwww./wwwwwww/wkkwkkw/wwwwwww/..www../.w.w.w.", x - 4, y - 15);
    for (let i = 0; i < 14; i++)
      dot(x - 8 - i, y - 43 + Math.sin(t * 43 + i * 0.4) * 1.5, cyan, 1, 6 - Math.floor(i / 4));
    // The raised stern and the captain travel together, even as the hull sinks into mist.
    dot(x - 40, y - 5, shade, 19, 6);
    dot(x - 41, y - 6, cyan, 21);
    const cx = x - 31,
      fy = y - 6;
    sprite(
      "...oo.../..kkkk../kkkkkkkk/ooooooo./.ccccc../.ckckc../..www.../.ttctt../.ttctt../.ttctt../.ooooo../.ttttt../.tt.tt../.cc.cc..",
      cx,
      fy,
    );
    const wave = ease(t, 0.27, 0.39) - ease(t, 0.67, 0.76);
    line(cx + 2, fy - 6, cx + 6, fy - 6 - 4 * wave, mist);
    const hand = cx + 6 + wave * 3 * Math.sin(t * 55);
    line(cx + 6, fy - 6 - 4 * wave, hand, fy - 3 - wave * 12, mist);
    disc(hand, fy - 3 - wave * 12, 1, snow);
  });
  for (let i = 0; i < 34; i++) {
    const u = phase(t, 0.72 + noise(i) * 0.15, 0.89 + noise(i) * 0.11);
    fade(arc(u), () =>
      star(
        x + noise(i + 9) * 76 - 38 - u * 26,
        y + 9 - 40 * noise(i + 1) - u * 16,
        mist,
        i % 4 ? 0 : 1,
      ),
    );
  }
}

export const wishingWell = tableau((w, x, y) => {
  const { t, dot, line, disc, star, fade } = w;
  // On steep ground extend the masonry down to the path.
  for (let i = -9; i <= 9; i++) dot(x + i, y - 4, "#393662", 1, Math.max(1, ground(x + i) - y + 4));
  const walk = ease(t, 0.02, 0.24);
  const a = Math.round(x - 15 - 49 * (1 - walk));
  const feet = ground(a);
  const kiss = ease(t, 0.65, 0.73) - ease(t, 0.8, 0.86);
  const toss = ease(t, 0.24, 0.31) - ease(t, 0.33, 0.41);
  const shoulder = person(w, a, feet, cyan, { walk: walk < 1, lean: 2 * kiss });
  const hand = a + 5 + 3 * toss,
    palm = shoulder + 1 - 6 * toss;
  line(a + 2, shoulder + 1, hand, palm, snow);
  if (t < 0.31) disc(hand, palm - 2, 1, gold);
  else if (t < 0.46) {
    const flight = phase(t, 0.31, 0.46);
    const cx = x - 7 + 7 * flight,
      cy = feet - 20 + (y - feet + 10) * flight - 20 * arc(flight);
    fade(0.2, () => disc(cx, cy, 4, gold));
    const radius = Math.round(Math.abs(Math.cos(flight * 15)) * 1.6);
    dot(cx - radius, cy - 1, gold, 2 * radius + 1, 3);
    dot(cx, cy + 1, "#e98a34");
    dot(cx, cy - 1, snow);
  }
  const rise = ease(t, 0.49, 0.63);
  const lip = y - 10;
  dot(x - 10, lip - 1, lilac, 21, 3);
  dot(x - 8, lip - 1, cyan, 17);
  for (let i = 0; i < 20; i++) {
    const p = phase(t, 0.445 + 0.14 * noise(i), 0.54 + 0.33 * noise(i));
    fade(arc(p), () =>
      star(
        x + (noise(i + 2) - 0.5) * p * 44,
        lip - arc(p) * 18 - p * 8,
        i % 2 ? gold : cyan,
        i % 4 ? 0 : 1,
      ),
    );
  }
  const b = x - 2 - 5 * kiss,
    head = lip + 6 - 15 * rise + (feet - y + 4) * kiss;
  if (rise > 0) {
    // Clip the dress and hair against the rim as she rises.
    const bottom = Math.round(lip);
    const top = Math.round(head);
    for (let j = top - 5; j < bottom; j++) {
      const v = j - top;
      if (v < 5) dot(b - 2, j, "#aa4556", 8);
      if (v >= 2) dot(b - 2, j, v === 3 ? snow : pink, 6);
      if (v >= -2 && v <= 1) dot(b - 3, j, "#ffd09c", 6);
      if (v === -1) dot(b - 2, j, ink, kiss > 0.8 ? 2 : 1);
      if (v === 1) dot(b - 3, j, "#f85573");
      if (v <= -3) dot(b - 3, j, "#f38158", 7);
      if (v >= -2) dot(b + 3 + Math.sin(v * 0.5 + t * 32), j, "#ec734a", 2);
      if (v === -4) dot(b + 2, j, snow, 2, 2);
    }
    if (rise > 0.8) line(b - 1, head + 4, b - 4 - 3 * kiss, lip - 1 - 3 * kiss, snow);
  }
  for (let row = 0; row < 3; row++) {
    dot(x - 9, lip + 1 + row * 3, "#393662", 19, 3);
    for (let j = 0; j < 19; j++)
      if ((j + 3 * row) % 6) dot(x - 9 + j, lip + 1 + row * 3, j < 10 ? lilac : "#7974ad", 1, 2);
  }
  dot(x - 11, lip, snow, 23, 2);
  if (kiss > 0.86) star(b - 3, head - 8, gold, Math.round(2 * arc(phase(t, 0.71, 0.83))));
});

export const landscape = tableau((w, x, y) => {
  const { t, line, dot, disc } = w;
  const admire = ease(t, 0.78, 0.9);
  const px = x - 15 - 9 * admire,
    py = ground(px);
  const arm = person(w, px, py, lilac, { walk: admire > 0 && admire < 1, lean: 1 - admire });
  dot(px - 4, arm - 7, red, 9, 2);
  dot(px - 2, arm - 8, red, 5);
  dot(px - 6, arm - 1, gold, 5, 4);
  dot(px - 5, arm, pink, 2);
  dot(px - 3, arm + 1, cyan);
  for (const d of [-1, 1]) line(x, y - 29, x + d * 10, ground(x + d * 10) - 1, "#e49555");
  dot(x - 12, y - 26, gold, 25, 20);
  dot(x - 11, y - 25, snow, 23, 18);
  const progress = phase(t, 0.08, 0.77);
  // Paint alternating strokes. The brush tip is also the reveal boundary.
  const stroke = Math.min(7, Math.floor(progress * 8));
  const sweep = ease(progress * 8 - stroke, 0, 1);
  const path = 44 * stroke + 44 * sweep;
  for (let i = 0; i < path; i++) {
    const pass = Math.floor(i / 44),
      row = pass * 2 + (i % 2);
    const c = Math.floor((i % 44) / 2);
    const col = pass % 2 ? 21 - c : c;
    const ridge = 7 + Math.round(Math.sin(col * 0.75) * 1.6 + Math.cos(col * 0.5));
    let color = row < 4 ? "#7756bb" : pink;
    if ((col - 14) ** 2 + (row - 4) ** 2 < 6) color = snow;
    if (row >= ridge) color = "#493578";
    if (row >= 10) color = col > 12 && col < 16 && row % 2 ? gold : "#6571be";
    if (row >= 12 + Math.sin(col * 0.5) * 2) color = ink;
    if (col >= 4 && col <= 8 && row >= 10 && row <= 13)
      color = col === 5 && row === 12 ? gold : "#301c46";
    if (Math.abs(col - 6) <= row - 8 && row < 11) color = red;
    dot(x - 11 + col, y - 24 + row, color);
  }
  const tip = x - 11 + 21 * (stroke % 2 ? 1 - sweep : sweep);
  const raise = ease(t, 0.015, 0.08) - ease(t, 0.78, 0.88);
  const bx = px + 7 + (tip - px - 7) * raise;
  const by = arm + 2 + (y - 24 + 2 * stroke - arm - 2) * raise;
  const handX = px + 5 + Math.min(5, (bx - px - 6) * 0.32);
  const handY = arm + (by - arm) * 0.48;
  line(px + 2, arm + 1, handX, handY, lilac);
  line(handX, handY, bx, by, gold);
  dot(handX - 1, handY, snow, 2, 2);
  disc(bx, by, 1, ink);
});
