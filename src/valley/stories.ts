import { afterDark } from "./afterDark";
import { aurora, eclipse, giant, mist, seasons, storm } from "./atmosphere";
import { abduction, chase, dog, hikers, magic, walker, yarn } from "./characters";
import { bike, fishing, forager, marshmallows, photo, train } from "./daily";
import { duels } from "./duels";
import {
  code,
  dinosaur,
  dragon,
  glitch,
  hitchhiker,
  homecoming,
  lateNight,
  portals,
  raid,
} from "./encounters";
import { devStories, games } from "./games";
import { memories } from "./memories";
import { outdoors } from "./outdoors";
import {
  arc,
  cyan,
  ease,
  gold,
  ground,
  lilac,
  noise,
  phase,
  pink,
  red,
  snow,
  type World,
} from "./pixels";
import { poems } from "./poems";
import { birds, delivery, fireworks, helicopter, moon, perseids, sleigh, weather } from "./skyline";
import { television } from "./television";
import { constellation, family, workshop } from "./trevisoft";

import { disco, ghostShip, landscape, wishingWell } from "./valleyNights";

function garden(w: World) {
  const { t, spot, dot, line, disc, star } = w;
  const x = spot(0.14),
    p = phase(t, 0, 0.2);
  if (p < 1) star(x - 72 + 72 * p, -12 + (ground(x) + 11) * p * p, gold, 2);
  for (let i = -6; i <= 6; i++) {
    const bx = x + i * 8,
      y = ground(bx),
      start = 0.2 + Math.abs(i) * 0.055;
    const growth = ease(t, start, start + 0.18) - ease(t, 0.82 + noise(i) * 0.04, 1);
    if (!growth) continue;
    const h = Math.round((7 + noise(i + 9) * 9) * growth);
    const top = bx + Math.sin(31 * t + i) * 2 * growth;
    line(bx, y - 1, top, y - h, "#66cf96");
    if (h > 4) dot(bx + (i % 2 ? 1 : -3), y - 4, "#9fe681", 3, 2);
    if (growth > 0.6) {
      disc(top, y - h, Math.round(2 * growth), i % 3 ? pink : snow);
      dot(top, y - h, gold);
    }
  }
}

function fireflies(w: World) {
  const { left, width, t, fade, dot } = w;
  for (let i = 0; i < 38; i++) {
    const x = left + width * noise(i + 7) + 10 * Math.sin(14 * t + i);
    const y = ground(x) - 2 - (6 + 30 * noise(i + 2)) * arc(t) + 4 * Math.cos(23 * t + i);
    fade(arc(t) * (0.55 + 0.45 * Math.sin(33 * t + i)), () => {
      if (y >= ground(x)) return;
      fade(0.22, () => dot(x - 1, y - 1, gold, 3, 3));
      dot(x, y, snow);
    });
  }
}
function camp(w: World) {
  const { spot, t, fade, line, disc, dot } = w;
  const x = spot(0.05),
    y = ground(x);
  const h = ease(t, 0.17, 0.28) - ease(t, 0.74, 0.92);
  fade(ease(t, 0, 0.12) - ease(t, 0.93, 1), () => {
    for (let i = 0; i < 12; i++) {
      const g = ground(x - 27 + i);
      line(x - 27 + i, g - 1, x - 21, g - 13, i < 7 ? lilac : "#604393");
    }
    walker(w, x + 11, gold, -1, false);
    line(x + 10, ground(x + 11) - 7, x + 2, y - 13, snow);
    dot(x, y - 14, t > 0.7 ? "#bf7344" : snow, 3, 3);
    fade(h, () => {
      fade(0.2, () => disc(x, y - 3, 11, gold));
      for (let j = -3; j <= 3; j++) {
        const size = 2 + (4 - Math.abs(j)) * (1.3 + 0.9 * Math.sin(97 * t + j)) * h;
        dot(x + j, y - size, red, 1, size);
        dot(x + j, y - size * 0.56, gold, 1, size * 0.56);
      }
      for (let i = 0; i < 5; i++) {
        const u = (t * 4 + i * 0.2) % 1;
        fade(1 - u, () => dot(x - 12 * u + 2 * Math.cos(t * 20 + i), y - 7 - 22 * u, gold));
      }
    });
    dot(x - 4, y - 2, "#b56e56", 9, 2);
  });
}
function haunted(w: World) {
  const { t, spot, fade, sprite } = w;
  const x = spot(0.08);
  const walk = ease(t, 0, 0.4),
    run = ease(t, 0.48, 0.94);
  fade(ease(t, 0, 0.07) - ease(t, 0.85, 0.98), () => {
    walker(w, x - 40 + 40 * walk - 66 * run, cyan, t < 0.48 ? 1 : -1, t < 0.4 || t > 0.48);
    fade(ease(t, 0.32, 0.5) - ease(t, 0.79, 0.92), () => {
      const gx = x + 15 - 39 * ease(t, 0.5, 0.75);
      sprite(
        "..wwwww/.wwwwwww/wwkkwwkkw/wwkkwwkkw/wwwwwwwww/.wwwkkww/wwwwwwwww/w.ww.ww.w",
        gx,
        ground(gx) - 4 - 9 * arc(phase(t, 0.32, 0.92)) + Math.sin(t * 46) * 2,
      );
    });
  });
}
function launch(w: World) {
  const { spot, t, fade, dot, sprite, disc } = w;
  const x = spot(0.62),
    base = ground(x),
    y = base - 4 - 115 * phase(t, 0.45, 0.87) ** 2;
  fade(ease(t, 0, 0.08) - ease(t, 0.88, 1), () => {
    dot(x - 10, base - 3, lilac, 21, 3);
    dot(x - 8, base - 17, lilac, 2, 14);
    if (t > 0.29) {
      for (let i = 0; i < 16; i++) {
        const p = phase(t, 0.29 + i * 0.018, 0.62 + i * 0.018);
        fade(arc(p) * 0.65, () =>
          disc(x + (i % 2 ? 1 : -1) * p * 24, base - 3 - 7 * p, 1 + 3 * p, lilac),
        );
      }
      dot(x - 1, y, gold, 3, Math.min(base - y, 7 + 2 * Math.sin(t * 137)));
    }
    sprite(
      "....r/...rrr/..rrrrr/..wwwww/..wtttw/..wcttw/..wwwww/..wwwss/.rwwwwwr/.rwwwwwr/rrsssssrr/..kkkkk",
      x,
      y,
    );
  });
}
export const stories: Record<string, (w: World) => void> = {
  ...afterDark,
  disco,
  ghostShip,
  landscape,
  wishingWell,
  abduction,
  chase,
  camp,
  train,
  photo,
  bike,
  fishing,
  forager,
  marshmallows,
  aurora,
  mist,
  seasons,
  eclipse,
  giant,
  storm,
  homecoming,
  hitchhiker,
  portals,
  dinosaur,
  code,
  glitch,
  raid,
  lateNight,
  dragon,
  constellation,
  workshop,
  family,
  delivery,
  garden,
  haunted,
  magic,
  launch,
  fireflies,
  dog,
  yarn,
  hikers,
  snow: (w) => weather(w, true),
  rain: (w) => weather(w, false),
  fireworks,
  sleigh,
  birds,
  helicopter,
  windows: (w) => fireflies(w),
  howl: (w) => moon(w, true),
  moon: (w) => moon(w, false),
  perseids,
  ...poems,
  ...outdoors,
  ...duels,
  ...television,
  ...games,
  ...devStories,
  ...memories,
};
