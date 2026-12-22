import {
  arc,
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

// Alternate the planted foot. Sample the terrain at each toe, including on slopes.
export function walker(w: World, x: number, color: string, face: number, walking = true) {
  const { dot, line, shadow } = w;
  const y = ground(x),
    step = walking ? Math.sin(x * 0.81) : 0;
  const waist = y - 5 + Math.round(Math.abs(step));
  shadow(x, 3);
  for (const dir of [-1, 1]) {
    const foot = x + Math.round(dir * (walking ? step * 2 : 1));
    const toe = ground(foot) - 1 - (walking && dir * Math.cos(x * 0.81) > 0.4 ? 1 : 0);
    line(x, waist, foot, toe, "#8086bf");
    dot(foot, toe, snow, 2);
  }
  dot(x - 2, waist - 5, color, 5, 6);
  dot(x - face * 3, waist - 4, "#9d573c", 2, 4);
  dot(x - 1, waist - 8, snow, 4, 3);
  dot(x + face, waist - 7, ink);
  dot(x - 2, waist - 9, color, 5, 2);
  dot(x + face * 3, waist - 8, color);
  line(x, waist - 4, x + step * 2, waist - 1, snow);
}
export function hikers(w: World) {
  for (let i = 0; i < 3; i++) {
    const x = w.left - 9 + (w.width + 65) * w.t - i * 19;
    walker(w, x, [gold, red, lilac][i] ?? gold, 1);
  }
}
type Animal = "dog" | "fox" | "wolf" | "kitten" | "cow";
const bodies = {
  dog: "........nnn/.......nnooo/o......nnoko/.o.....nowwww/..oowooooow/..ooowooow/..oooooow",
  fox: "........r..r/w.......rrrr/.ww....rrrkr/..rr...rrowww/...rrrrrrww/...rrrrrrw/....rroww",
  wolf: "........s..s/........ssbs/.......ssskss/ss....sswwwwww/.ssssssssww/..bbbbssww/...sbbbsw",
  kitten: "........o.o/o.......ooo/o......owkw/.ooooooooww/..oonooow/..oooooo",
  cow: ".........o..o/........kwkkwk/.kkkkkkkwwwwwk/kwkkwwkwkwkwkk/kwkkwwwwwwwwwk/kkwwwkkkppppk/..wwwwwwkppk",
};
export function pet(w: World, name: Animal, x: number, face: number, moving: boolean, lift = 0) {
  const { dot, sprite, shadow, line } = w;
  const step = moving ? Math.sin(x * 0.66) : 0;
  const y = ground(x) - Math.round(lift);
  shadow(x);
  const stride = Math.round(1.6 * step);
  for (const side of [-1, 1]) {
    const hip = x + side * 3;
    const foot = hip + side * stride;
    const toe = (lift > 0 ? y : ground(foot)) - 1 - (moving && step * side > 0.52 ? 1 : 0);
    line(hip, y - 4, foot, toe, name === "wolf" ? lilac : name === "cow" ? snow : gold);
    dot(foot, toe, snow);
  }
  sprite(bodies[name], x, y - 3, face);
}
export function dog(w: World) {
  const { left, width, t, disc } = w;
  const end = left + width * 0.88;
  const p = phase(t, 0.015, 0.39);
  const run = ease(t, 0.06, 0.46),
    back = ease(t, 0.52, 0.99);
  const x = left - 10 + (end - left + 3) * (run - back);
  const ball = left - 3 + (end - left + 3) * p;
  if (t < 0.46) {
    const bounce =
      p < 0.55
        ? 36 * arc(p / 0.55)
        : p < 0.83
          ? 15 * arc((p - 0.55) / 0.28)
          : 5 * arc((p - 0.83) / 0.17);
    disc(ball, ground(ball) - 3 - bounce, 2, red);
  } else {
    const muzzle = x + 7 * (1 - 2 * ease(t, 0.485, 0.515));
    disc(muzzle, ground(muzzle) - 3 - 3 * ease(t, 0.46, 0.485), 2, red);
  }
  pet(w, "dog", x, t < 0.5 ? 1 : -1, t < 0.46 || t > 0.52);
}
export function yarn(w: World) {
  const { t, spot, dot, line, disc } = w;
  const start = spot(0.12),
    end = start + 51;
  const p = ease(t, 0.18, 0.4) - ease(t, 0.6, 0.81);
  const ball = start + 51 * p;
  const x =
    t < 0.51
      ? start - 43 + 32 * ease(t, 0.04, 0.16) + 50 * ease(t, 0.23, 0.42) + 22 * ease(t, 0.42, 0.51)
      : end + 10 - 50 * ease(t, 0.63, 0.84);
  w.fade(ease(t, 0, 0.06) - ease(t, 0.91, 1), () => {
    for (let i = start; i < ball; i++) dot(i, ground(i) - 1, pink);
    const y = ground(ball) - 5;
    disc(ball, y, 4, pink);
    for (let i = -1; i <= 1; i++) {
      const a = ball / 4 + i;
      line(ball + 3 * Math.sin(a), y - 3, ball - 3 * Math.sin(a), y + 3, "#bd4279");
    }
    pet(
      w,
      "kitten",
      x,
      t < 0.51 ? 1 : -1,
      t < 0.16 || (t > 0.23 && t < 0.51) || (t > 0.63 && t < 0.84),
      16 * arc(phase(t, 0.42, 0.51)),
    );
    if ((t > 0.16 && t < 0.24) || (t > 0.55 && t < 0.63))
      line(x, ground(x) - 4, ball, ground(ball) - 4, gold);
  });
}
export function chase(w: World) {
  const { t, right, width, dot } = w;
  const x = right + 18 - (width + 45) * t;
  const hop = arc((t * 6) % 1);
  pet(w, "fox", x, -1, true, 9 * hop);
  const bx = x - 12,
    by = ground(bx) - 17 - 7 * hop;
  const wing = Math.round(1 + Math.abs(Math.sin(t * 190)) * 2);
  dot(bx - wing, by - 1, pink, wing * 2 + 1, 2);
  dot(bx, by - 2, snow, 1, 4);
}
export function wolf(w: World, x: number) {
  const { t, sprite, line } = w;
  const pos = x - 56 + 56 * ease(t, 0.05, 0.29) - 56 * ease(t, 0.74, 0.98);
  w.fade(ease(t, 0, 0.1) - ease(t, 0.91, 1), () => {
    const y = ground(pos);
    if (t < 0.31 || t > 0.72) pet(w, "wolf", pos, t < 0.31 ? 1 : -1, t < 0.29 || t > 0.74);
    else {
      sprite(
        "........s..k/.......ss.sw/.......sssw/......sskw/......ssww/.....sswww/....sssww/....bsbsw/...bbsbsw/..bbbbbss/.ssbbbs.s/ss..sss.s/...wwww.ww",
        pos,
        y,
      );
      for (let j = 0; j < 3; j++) {
        const p = phase(t, 0.35 + j * 0.094, 0.5 + j * 0.094);
        w.fade(arc(p), () => {
          const a = pos + 7 + p * 13,
            b = y - 14 - p * 12;
          line(a - 2, b - 2, a + 1, b, lilac);
          line(a + 1, b, a + 2, b + 3, lilac);
        });
      }
    }
  });
}
export function abduction(w: World) {
  const { t, spot, dot, sprite, fade } = w;
  const x = spot(0.38),
    y = ground(x);
  const cow = x - 39 + 39 * ease(t, 0, 0.24);
  const fly = phase(t, 0.82, 0.97) ** 3;
  const sx = x - 72 + 72 * ease(t, 0.06, 0.31) + fly * 160;
  const sy = y - 50 + Math.sin(t * 33) * 1.5 - 48 * fly;
  const beam = ease(t, 0.31, 0.41) - ease(t, 0.68, 0.75);
  fade(beam * 0.37, () => {
    for (let i = 0; i < y - sy - 3; i++) {
      const r = 2 + Math.floor(i * 0.19);
      dot(sx - r, sy + 3 + i, "#8efffb", 2 * r + 1);
    }
  });
  fade(ease(t, 0, 0.06) - ease(t, 0.63, 0.69), () =>
    pet(w, "cow", cow, 1, t < 0.24 || t > 0.45, 43 * ease(t, 0.43, 0.69)),
  );
  fade(ease(t, 0.06, 0.16) - ease(t, 0.9, 0.98), () => {
    sprite(
      ".......cccccc/......cwwccctc/.....cwwccccttc/....cctttttttttc/..ssssssssssssssss/wwwwwwwwwwwwwwwwwwww/.bbbbbbbbbbbbbbbbbb/...dddddddddddddd",
      sx,
      sy + 4,
    );
    for (let j = -2; j <= 2; j++) dot(sx + 4 * j, sy + 2, Math.sin(t * 60 + j) > 0 ? gold : pink);
  });
}
export function magic(w: World) {
  const { t, spot, dot, sprite, star, fade, ctx } = w;
  const x = spot(0.72),
    y = ground(x);
  fade(ease(t, 0.01, 0.09) - ease(t, 0.86, 0.97), () => {
    // The hat is already upside down. Clip the rabbit at its open brim before the leap.
    dot(x - 5, y - 9, ink, 11, 9);
    dot(x - 4, y - 8, "#514690", 7, 8);
    dot(x - 5, y - 7, red, 11, 2);
    dot(x - 7, y - 10, lilac, 15, 2);
    dot(x - 5, y - 10, ink, 11, 1);
    const pop = ease(t, 0.22, 0.31) - ease(t, 0.34, 0.39) + ease(t, 0.4, 0.49);
    const leap = phase(t, 0.51, 0.66),
      run = phase(t, 0.66, 0.92);
    const bx = x + leap * 23 + run * 48;
    const by = ground(bx) + 5 - pop * 13 + leap * 8 - 18 * arc(leap) - 7 * arc((run * 3) % 1);
    ctx.save();
    if (leap < 0.3) {
      ctx.beginPath();
      ctx.rect(x - 20, y - 52, 40, 42);
      ctx.clip();
    }
    sprite("..ww..ww/..wp..pw/..wp..pw/..wwwwww/.wwwkwkw/.wwwwwwpp/wwwwwwww/.wwwww/.ww.ww", bx, by);
    ctx.restore();
    for (let i = 0; i < 6; i++)
      fade(arc(phase(t, 0.11 + i * 0.024, 0.23 + i * 0.024)), () =>
        star(x - 10 + 20 * noise(i), y - 10 - i * 2, gold, 1),
      );
  });
}
