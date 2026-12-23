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

function health(w: World, x: number, y: number, hp: number) {
  w.dot(x - 10, y, ink, 21, 4);
  w.dot(x - 9, y + 1, hp < 0.35 ? red : "#6ced92", 19 * hp, 2);
}

const wildheart = tableau((w, x) => {
  const { t, sprite, line, dot, star, fade, disc } = w;
  const green = "#7ff694";
  const ally = x + 5,
    floor = ground(ally);
  const a = x - 49 + 73 * ease(t, 0.22, 0.39),
    b = ground(a);
  const shift = ease(t, 0.14, 0.2) - ease(t, 0.5, 0.56);
  const heal = [0.63, 0.73, 0.83].reduce((sum, time) => sum + ease(t, time, time + 0.07), 0) / 3;
  // A wounded ranger gets cover before the druid returns to caster form.
  sprite(
    "...gg..../..glgg.../.gggggg../.nwwkw.../.nwwww.../..ggoog../.ggggggg./.nggggn../..nn.nn..",
    ally,
    floor - 3 * heal,
  );
  for (const d of [-1, 1]) line(ally + d * 2, floor - 3 * heal, ally + d * 2, floor - 1, lilac);
  dot(ally - 3, floor - 2, ink, 3, 2);
  dot(ally + 1, floor - 2, ink, 3, 2);
  health(w, ally, floor - 19, 0.16 + heal * 0.84);
  w.shadow(a, 11);
  fade(1 - shift, () => {
    sprite(
      "........kkk......../......kkkkkkk....../.w...kkkookkkk...w./.sw.kkkokkkkkk.wss./.sswkkkkoookkkwss../.dbskkkkkkkkkksbd../bbdbbkkwnnnwkkbbdbb/bbcdbkknnnnnkkbdcbb/.bdobkknooonkkbodb./..bbdkkkokokkkkdbb../.bdddbkkkokkkbdddb./.bdbbdooodooodbbdb./.kbbkdddbcbdddkbbk./.kkkdbbbdodbbbdkkk./..kkdbdddbdddbdkk../....ddbdbobdbdd..../....bdbddoddbdb..../...dbbbddoddbbbd.../...oooooooboooooo.../...sss.......sss...",
      a,
      b,
    );
    const staff = a + 15;
    for (let i = 0; i < 3; i++) line(a + 7, b - 11 + i, staff - 2, b - 14 + i, "#7156ae");
    dot(staff - 3, b - 14, gold, 3, 3);
    line(staff - 3, b - 1, staff, b - 26, gold);
    sprite(
      "b...........b/bb....p....bb/dbbobpppbobbd/.dbbbopobbbd./..dbbbobbbbd../...dbbobbd.../.....ooo.....",
      staff,
      b - 21,
    );
    star(staff, b - 26, "#b783ff", 2);
    if (t > 0.56 && t < 0.68) {
      const p = phase(t, 0.56, 0.68);
      star(staff + (ally - staff) * p, b - 26 + (floor - b + 19) * p - 16 * arc(p), green, 3);
    }
  });
  fade(shift, () => {
    for (const d of [-1, 1])
      for (const side of [-1, 1]) {
        const foot = a + d * 8 + side * 4 * Math.sin(a * 0.43);
        for (let j = -1; j <= 1; j++) line(a + d * 8 + j, b - 8, foot + j, b - 1, "#735170");
        dot(foot - 1, b - 2, gold, 3, 2);
      }
    sprite(
      ".....bbbbbb.....k...k../...bbdddddbbb..kkkkkk../..bdddddbbbddkkkoookkk./.bdddddbccbddkkkowokkk./bdddddbboobbddkkkknnnnn/kddddddbbbbdddkkknnnooo/kddddddddddddddkkknnnkk/.kkkkkkkkkkkkkkkkkkk.../..kkkkkk....kkkkkk.....",
      a,
      b - 5,
    );
    for (let i = 0; i < 2; i++) {
      const p = phase(t, 0.26 + 0.06 * i, 0.4 + 0.06 * i);
      if (p > 0 && p < 1) {
        const tip = x + 91 - 56 * p;
        line(tip, b - 10, tip + 10, b - 10, red);
        sprite("..w/.ww/www/.ww/..w", tip, b - 7);
      }
      burst(w, x + 35, b - 10, phase(t, 0.4 + 0.06 * i, 0.46 + 0.06 * i), gold, 12);
    }
  });
  for (const start of [0.12, 0.48]) burst(w, a, b - 10, phase(t, start, start + 0.13), green, 25);
  const bloom = ease(t, 0.64, 0.7);
  if (!bloom) return;
  for (let i = 0; i < 80; i++) {
    const angle = (i * Math.PI) / 40;
    const px = ally + 25 * bloom * Math.cos(angle),
      py = floor + 5 * bloom * Math.sin(angle);
    dot(px, py, green, 2);
    if (i % 8 === 0) star(px, py - 2, gold, 1);
  }
  const flower = ally - 9;
  line(flower, floor, flower, floor - 10 * bloom, green);
  for (let i = 0; i < 6; i++)
    disc(flower + 3 * Math.sin(i), floor - 10 * bloom + 3 * Math.cos(i), 2, "#f99fee");
  disc(flower, floor - 10 * bloom, 2, gold);
  const pulse = ((t - 0.64) * 10) % 1;
  fade(arc(pulse), () => sprite(".gg./gggg/.gg.", ally + 6, floor - 6 - 10 * pulse));
});

const overtime = tableau((w, x) => {
  const { t, dot, line, sprite, disc } = w;
  const push = ease(t, 0.03, 0.29) * 30 + ease(t, 0.76, 0.95) * 65;
  const cart = x - 46 + push,
    base = ground(cart) - 4 + Math.sin(47 * t);
  for (const d of [-1, 1]) dot(cart + d * 7 - 3, base - 1, cyan, 6, 2);
  sprite(
    "......wwwww....../.....wcccccw...../..ssskcccccskss../.ssskkkkkkkksss../ttttttttttttttttt/.swwssssssssswws.",
    cart,
    base,
  );
  const soldier = cart + 20,
    medic = cart - 21;
  const heal = ease(t, 0.44, 0.69);
  const hp = 1 - 0.88 * ease(t, 0.23, 0.36) + 0.88 * heal;
  const floor = ground(soldier),
    h = floor + 3 * (1 - hp),
    m = ground(medic);
  for (const d of [-1, 1])
    for (const a of [medic, soldier]) {
      const step = t > 0.29 && t < 0.76 ? 0 : Math.sin(push * 0.57);
      const foot = a + d * (3 + step * 2);
      for (let j = -1; j <= 1; j++)
        line(a + d + j, ground(a) - 9, foot + j, ground(a) - 1, j < 0 ? lilac : ink);
      dot(foot - 1, ground(a) - 2, ink, 4, 2);
    }
  sprite(
    "..w.ww.ww../..wwwwwwww./.sswwwwwww./..ddkrrrrrr/..tbkoooooo/..ttkssskk./...tkksskk./.ssttkkkk../.twttwktwt./ttwrttwtttr/ttrrwttwtrr/.tkkswttwk./..kkkdbkkk./..rkkkkkr../..kkbbkkk..",
    soldier,
    h - 6,
  );
  sprite(
    ".n.rrr.r..../..rrrnnnn.../...nnnwwww../..kkkwwkw.../...bpwwww.../..pbkkwwk.../.pbkksskkpb./.pbksbbskpb./.dbkkkkkkbd./.dkbbbbbbkd./.kkkdkbdkkk./.kkkdbbdkkk./.kkkbbbbkkk./.kkbbkkbbkk./.kbbkkkkbbk.",
    medic,
    m - 6,
  );
  const violet = "#a25cff";
  line(medic - 4, m - 14, medic - 9, m - 10, violet);
  line(medic + 4, m - 14, medic + 9, m - 15, gold);
  disc(medic - 9, m - 10, 2, violet);
  disc(medic + 9, m - 15, 2, gold);
  sprite(
    "...rrr........./..ssssswwwwww../rrkttttttttttks/..kkkssskksssk./....kk...rr....",
    soldier + 8,
    h - 9,
  );
  health(w, soldier, floor - 28, hp);
  const enemy = x + 65,
    ey = ground(enemy) - 12;
  if (t < 0.74)
    sprite(
      "....rrr..../...nnnnn.../rrrwrrrrrrr/kkkkkkknnnn/...skkks.../..skkkkks../.sk.....ks.",
      enemy,
      ey + 7,
    );
  for (let i = 0; i < 3; i++) {
    const hit = phase(t, 0.15 + i * 0.05, 0.24 + i * 0.05);
    if (hit > 0 && hit < 1) {
      const tip = enemy + (soldier - enemy) * hit;
      line(tip, ey + (h - 12 - ey) * hit, tip + 6, ey + (h - 12 - ey) * hit, red);
    }
    burst(w, soldier, h - 10, phase(t, 0.24 + i * 0.05, 0.29 + i * 0.05), red, 9);
  }
  // Moira banks a healing orb off the ground beside Soldier.
  const orb = phase(t, 0.35, 0.71);
  if (orb > 0 && orb < 1) {
    const a = medic + 9 + 49 * orb,
      b = ground(a) - 5 - 16 * Math.abs(orb * 2 - 1);
    w.fade(0.24, () => disc(a, b, 8, gold));
    disc(a, b, 4, gold);
    w.star(a, b, snow, 2);
    if (Math.abs(a - soldier) < 22) {
      line(a, b, soldier, h - 10, gold);
      sprite("..gg.../..gg.../gggggg./gggggg./..gg.../..gg...", soldier, floor - 30);
    }
  }
  const rockets = phase(t, 0.59, 0.74);
  if (rockets > 0 && rockets < 1)
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 7; j++) {
        const p = Math.max(0, rockets - j * 0.018);
        const a = soldier + 15 + (enemy - soldier - 15) * p;
        const b = h - 12 + (ey - h + 12) * p + 4 * Math.sin(16 * p + 2.094 * i);
        dot(a, b, j === 0 ? snow : j < 3 ? cyan : "#357ffa", 2, j === 0 ? 2 : 1);
      }
    }
  burst(w, enemy, ey, phase(t, 0.74, 0.87), gold, 24);
});
export const duels = { wildheart, overtime, streetDuel, iceAndFire };
