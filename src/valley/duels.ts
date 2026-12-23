import { burst, tableau } from "./cast";
import { arc, cyan, ease, gold, ground, ink, lilac, phase, red, snow, type World } from "./pixels";

const ryu =
  "...kkkkkk../..kddkdkkk./..rrrrrrrr./..nwwwwkw../...nwwwww../....nwwn.../.wwwwnnwww./wwswwnwwwsw/wwsswwwssww/.swwswswww./..wwswsww../..wwwwssw../..kkkkkkk..";
const blanka =
  "oo..o..oo....../.rooororoo...../..rroorooroo.../.orrooorogggg../.rroooogglggkg./..rroggglgggggg/.roggggggkwwwk./.ggllgggggggg../ggllggglggggg../ggggggggggggg../.gggggbggggg.../..ggbbbbggg..../..nnrrrnnn.....";
const ninja =
  "...kkkkk.../..kdddddk../..kkwwwkk../..kkoktkk../..kktttkk../...ktttk.../ttttkkktttt/.tctkkktct./.tttkkkttt./..ttkkktt../..ttkkktt../..kkkkkkk../..ttttttt..";
const scorpion = ninja.replaceAll("t", "o").replaceAll("c", "w");

function limb(w: World, x: number, y: number, a: number, b: number, color: string) {
  for (let i = -1; i <= 1; i++) w.line(x + i, y, a + i, b, i === -1 ? ink : color);
}

const streetDuel = tableau((w, x) => {
  const { t, dot, line, disc, star, sprite, fade } = w;
  const cast = ease(t, 0.24, 0.29) - ease(t, 0.39, 0.47);
  const fly = phase(t, 0.29, 0.45);
  const shock = phase(t, 0.61, 0.82);
  const hit = arc(phase(t, 0.45, 0.56));
  const zap = arc(phase(t, 0.64, 0.81));
  const a = x - 36 - 11 * zap,
    b = x + 34 + 9 * hit - 52 * (ease(t, 0.53, 0.64) - ease(t, 0.83, 0.94));
  const belt = ground(a) - 9 + Math.round(Math.sin(42 * t)) - 3 * zap;
  const crouch = ease(t, 0.55, 0.64) - ease(t, 0.79, 0.86);
  const waist = ground(b) - 8 - 6 * hit + Math.round(Math.cos(42 * t)) + 4 * crouch;
  const feet = ground(b) - 2 - 6 * hit;
  w.shadow(a, 10);
  w.shadow(b, 10);
  for (const d of [-1, 1]) {
    for (let i = -2; i <= 2; i++) {
      line(a + i, belt, a + d * 8 + i, belt + 8, i === -2 ? "#928dbe" : snow);
      line(b + i, waist, b + d * 6 + i, feet, "#70c451");
    }
    dot(a + d * 8 - 1, belt + 8, gold, 5);
    dot(b + d * 6 - 2, feet, "#bcf166", 6, 2);
    line(a - 2, belt - 11, a - 14, belt - 11 + d * 2 + Math.sin(70 * t) * 2, red);
  }
  sprite(ryu, a, belt);
  sprite(blanka, b, waist, -1);
  for (const d of [-1, 1]) {
    const fist = a + 5 + 11 * cast;
    limb(w, a + 3 * d, belt - 7, fist, belt - 5 + d * 2, gold);
    dot(fist - 1, belt - 6 + d * 2, red, 4, 3);
    limb(w, b + d * 5, waist - 8, b + d * 9, feet - 1, "#acf58e");
    dot(b + d * 9 - 2, feet - 1, "#7eca74", 5, 2);
  }
  if (t > 0.09 && t < 0.45) {
    const charge = ease(t, 0.09, 0.29);
    const px = a + 9 + 11 * cast + (x + 26 - a - 9 - 11 * cast) * fly;
    const py = belt - 5 + (ground(x + 34) - 12 - belt + 5) * fly;
    for (let j = 0; j < 7; j++) {
      const angle = t * 60 + j * 0.9;
      line(px, py, px + Math.cos(angle) * 9 - 16 * fly, py + Math.sin(angle) * 8, cyan);
    }
    disc(px, py, Math.round(7 * charge), cyan);
    disc(px, py, Math.round(5 * charge), snow);
  }
  burst(w, x + 26, ground(x + 34) - 12, phase(t, 0.45, 0.54), cyan, 23);
  fade(arc(shock), () => {
    for (let i = 0; i < 10; i++) {
      const angle = (i * Math.PI) / 5 + Math.floor(t * 40);
      let px = b,
        py = waist - 6;
      for (let j = 1; j <= 5; j++) {
        const nx = b + j * 5 * Math.cos(angle) + 3 * Math.sin(j * 4);
        const ny = waist - 6 + j * 4 * Math.sin(angle) + 3 * Math.cos(j * 4);
        line(px, py, nx, ny, i % 2 ? gold : cyan);
        px = nx;
        py = ny;
      }
    }
    star(a, belt - 18, gold, 3);
  });
});

const iceAndFire = tableau((w, x, y) => {
  const { t, line, sprite, dot, disc, fade } = w;
  const ice = phase(t, 0.13, 0.27);
  const thaw = ease(t, 0.38, 0.46);
  const hook = phase(t, 0.47, 0.56);
  const pull = ease(t, 0.56, 0.68) - ease(t, 0.79, 0.91);
  const kick = arc(phase(t, 0.69, 0.79));
  const blue = x - 37 + 56 * pull,
    yellow = x + 35 + 10 * arc(phase(t, 0.75, 0.85));
  for (const d of [1, -1]) {
    const left = d === 1;
    const a = left ? blue : yellow;
    const floor = ground(a),
      hip = floor - 10 - Math.round(Math.sin(36 * t)) - (left ? 10 * arc(phase(t, 0.56, 0.68)) : 0);
    const color = left ? "#299af5" : gold;
    const attack = left
      ? ease(t, 0.08, 0.13) - ease(t, 0.25, 0.34)
      : ease(t, 0.43, 0.47) - ease(t, 0.65, 0.71);
    w.shadow(a, 9);
    sprite(left ? ninja : scorpion, a, hip, d);
    for (const side of [-1, 1]) {
      const high = left && side === 1 ? kick : 0;
      const foot = a + side * 6 + high * 10;
      limb(w, a + side * 2, hip, foot, hip + 9 - 21 * high, ink);
      limb(w, a + side * 4 + high * 4, hip + 4 - 10 * high, foot, hip + 8 - 20 * high, color);
      const hand = a + d * (6 + 9 * attack);
      limb(w, a + side * 4, hip - 7, hand, hip - 4 + side * 2, gold);
      dot(hand - 2, hip - 6 + side * 2, color, 4, 4);
    }
    dot(a - 2, hip, color, 5, 5);
  }
  if (ice > 0 && ice < 1) {
    const a = blue + 15 + 50 * ice;
    disc(a, y - 14, 4, cyan);
    w.star(a, y - 14, snow, 5);
    line(a - 16, y - 14, a, y - 14, cyan);
  }
  fade(ease(t, 0.26, 0.28) - thaw, () => {
    for (let i = -10; i <= 10; i += 3) {
      const h = 21 + 6 * Math.cos(i);
      w.fade(0.65, () => dot(yellow + i, ground(yellow) - h, cyan, 3, h));
      line(yellow + i, ground(yellow) - h, yellow + i + 2, ground(yellow) - h - 4, snow);
    }
  });
  const flame = arc(phase(t, 0.36, 0.49));
  if (flame > 0)
    for (let i = -9; i <= 9; i += 2) {
      const height = flame * (12 + 7 * Math.sin(115 * t + i));
      dot(yellow + i, ground(yellow) - height, red, 2, height);
      dot(yellow + i, ground(yellow) - height * 0.6, gold, 2, height * 0.6);
    }
  burst(w, yellow, y - 12, phase(t, 0.38, 0.48), cyan, 23);
  if (hook > 0 && t < 0.68) {
    const tip = yellow - 13 + (blue + 4 - yellow + 13) * hook;
    line(yellow - 12, y - 14, tip, y - 14, gold);
    for (let i = tip; i < yellow - 12; i += 4) dot(i, y - 15, snow, 2, 2);
    sprite("....oo/..oooo/wwwwww/..oooo/....oo", tip, y - 11);
  }
  burst(w, x + 33, y - 19, phase(t, 0.74, 0.84), gold, 19);
});

const wildheart = tableau((w, x) => {
  const { t, sprite, line, dot, star, fade } = w;
  const run = ease(t, 0.24, 0.61);
  const a = x - 43 + 74 * run,
    b = ground(a);
  const green = "#7ff694";
  const shift = ease(t, 0.19, 0.23) - ease(t, 0.62, 0.66);
  w.shadow(a, 10);
  fade(1 - shift, () => {
    sprite(
      "w...........w/ww...n.....ww/.wwnnnnnnnww./..nnnonnnnn../.nnnwnnnwnnn./..nnnoooonn../...nnooonn.../..ggooooogg../.gggggoggggg./gglgggoggllgg/..ggnnnnngg../..gnnnoonng../..ggggogggg../.ggglgogglgg./.nnnn...nnnn.",
      a,
      b,
    );
    line(a + 8, b - 1, a + 10, b - 22, gold);
    w.disc(a + 10, b - 22, 3, green);
    star(a + 10, b - 22, snow, 1);
  });
  fade(shift, () => {
    for (const d of [-1, 1])
      for (const side of [-1, 1]) {
        const foot = a + d * 6 + side * 3 * Math.sin(a * 0.43);
        line(a + d * 6, b - 7, foot, b - 1, "#a76a45");
        dot(foot - 1, b - 2, gold, 3, 2);
      }
    sprite(
      "...nnn......n..n../..nnnnnnnnnnnnnnn./.nnnnoonnnnnnnnknn/nnnnoogoonnnnnnnooo/nnnnnoonnnnnnnnoook/nnnnnnnnnnnnnnnnn./.nnnnnnnnnnnnnn...",
      a,
      b - 4,
    );
  });
  for (const start of [0.16, 0.58]) burst(w, a, b - 10, phase(t, start, start + 0.15), green, 25);
  for (let i = 0; i < 22; i++) {
    const p = ease(t, 0.66 + i * 0.009, 0.75 + i * 0.009);
    const px = a + 10 + (i % 2 ? 1 : -1) * i * 3,
      py = ground(px);
    if (p === 0) continue;
    const top = py - p * (6 + 4 * Math.sin(i));
    line(px, py, px, top, green);
    dot(px - 2, py - 3, green, 3);
    w.disc(px, top, 2, i % 3 ? gold : cyan);
    dot(px, top, snow);
    if (p < 1) star(px, top - 5, green, 1);
  }
});

const overtime = tableau((w, x, y) => {
  const { t, dot, line, sprite, disc } = w;
  const push = ease(t, 0.03, 0.29) * 30 + ease(t, 0.64, 0.93) * 65;
  const cart = x - 46 + push,
    base = ground(cart) - 4 + Math.sin(47 * t);
  for (const d of [-1, 1]) dot(cart + d * 7 - 3, base - 1, cyan, 6, 2);
  sprite(
    "......wwwww....../.....wcccccw...../..ssskcccccskss../.ssskkkkkkkksss../ttttttttttttttttt/.swwssssssssswws.",
    cart,
    base,
  );
  const soldier = cart + 18,
    medic = cart - 17;
  const heal = ease(t, 0.41, 0.64);
  const hp = 1 - 0.88 * ease(t, 0.23, 0.36) + 0.88 * heal;
  const floor = ground(soldier);
  const h = floor + 4 * (1 - hp);
  const purple = "#c287ff";
  for (const d of [-1, 1]) {
    for (const a of [medic, soldier]) {
      const foot = a + d * (2 + Math.sin(push * 0.57) * 2);
      line(a, ground(a) - 6, foot, ground(a) - 1, lilac);
      dot(foot - 1, ground(a) - 1, snow, 3);
    }
  }
  sprite(
    "..ggggg../.ggggggg./.gkcccck./.ggkkkkg./..gwwwg../.ggoooggg/ggggggggg/.gggoggg./.gggoggg./..kkkkk..",
    soldier,
    h - 5,
  );
  dot(soldier + 3, h - 11, lilac, 10, 3);
  dot(soldier + 6, h - 11, cyan, 5);
  const m = ground(medic);
  sprite(
    "..pppp.../.pppppp../.pwwwwk../..pwww.../..bbbbb../.bbsbsbb./bbbsbsbbb/.bbbsbbb./.bbbsbbb./bbbbbbsbb",
    medic,
    m - 5,
  );
  disc(medic - 6, m - 11, 2, purple);
  disc(medic + 6, m - 11, 2, gold);
  dot(soldier - 9, floor - 22, ink, 19, 4);
  dot(soldier - 8, floor - 21, hp < 0.35 ? red : "#6ced92", 17 * hp, 2);
  for (let i = 0; i < 3; i++) {
    const hit = phase(t, 0.15 + i * 0.05, 0.24 + i * 0.05);
    if (hit > 0 && hit < 1)
      line(soldier + 60 * (1 - hit), h - 10, soldier + 60 * (1 - hit) + 7, h - 10, red);
    burst(w, soldier, h - 10, phase(t, 0.24 + i * 0.05, 0.29 + i * 0.05), red, 9);
  }
  if (heal > 0 && heal < 1) {
    const a = medic + 6 + heal * 29,
      b = m - 11 - 17 * arc(heal);
    disc(a, b, 5, gold);
    w.star(a, b, snow, 3);
    sprite("..gg.../..gg.../gggggg./gggggg./..gg.../..gg...", soldier, floor - 25);
    for (let i = 0; i < 10; i++)
      dot(soldier + 6 * Math.cos(i * 4), floor - 20 * ((i / 10 + t * 6) % 1), gold, 2, 2);
  }
  if (t > 0.65 && t < 0.81) line(soldier + 14, h - 10, soldier + 52, h - 10, cyan);
  burst(w, x + 43, y - 20, phase(t, 0.86, 0.98), gold, 29);
});
export const duels = { wildheart, overtime, streetDuel, iceAndFire };
