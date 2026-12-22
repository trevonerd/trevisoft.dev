import { cyan, ease, gold, ground, ink, lilac, noise, snow, type World } from "./pixels";

export function trail(w: World) {
  const { left, right, dot } = w;
  for (let x = left; x < right; x++) {
    const y = ground(x);
    dot(x, y, "#131431", 1, 90 - y);
    dot(x, y, noise(x) > 0.72 ? "#655382" : "#39335b");
    dot(x, y + 3, ink, 1, 90 - y - 3);
    if (noise(x + 11) > 0.86) dot(x, y - 1, "#48406a");
    if (noise(x + 53) > 0.9) dot(x, y + 2, "#31284d", 2);
  }
}

export function observatory(w: World, seconds: number, scan: boolean, name?: string) {
  const { t, dot, line, disc, fade } = w;
  const swing = scan ? ease(t, 0.02, 0.28) - ease(t, 0.68, 0.98) : 0;
  const angle = 0.49 + swing * 0.83 + 0.025 * Math.sin(t * 35) * swing;
  const x = 495,
    y = 35;
  const endX = x - 20 * Math.cos(angle),
    endY = y - 20 * Math.sin(angle);
  disc(x, y, 4, ink);
  for (let j = -3; j <= 3; j++) {
    const dx = -Math.sin(angle) * j,
      dy = Math.cos(angle) * j;
    line(x + dx, y + dy, endX + dx, endY + dy, j === -3 ? "#f19fa4" : j === -2 ? "#705d93" : ink);
  }
  line(
    endX + 2 * Math.sin(angle),
    endY - 2 * Math.cos(angle),
    endX - 2 * Math.sin(angle),
    endY + 2 * Math.cos(angle),
    cyan,
  );
  for (let i = 0; i < 8; i++) {
    const glow =
      name === "windows"
        ? 1 -
          ease(t, 0.04 + i * 0.026, 0.07 + i * 0.026) +
          ease(t, 0.65 + i * 0.026, 0.69 + i * 0.026)
        : 1;
    dot(486 + i * 4, 46, "#262144", 2, 2);
    const outage = name === "deploy" ? ease(t, 0.66, 0.72) - ease(t, 0.92, 1) : 0;
    fade(glow * (1 - outage), () => dot(486 + i * 4, 46, i % 3 ? gold : "#ff7763", 2, 2));
  }
  fade(0.5 + 0.5 * Math.sin(seconds * 2.7), () => dot(526, 26, snow, 2, 2));
}

export function village(w: World, seconds: number, name?: string) {
  const { dot, fade, t } = w;
  for (const x of [46, 148, 258, 380, 550, 596]) {
    const y = ground(x) - 5;
    dot(x - 6, y - 6, ink, 13, 12);
    for (let i = 0; i < 6; i++) dot(x - i - 1, y - 12 + i, "#211e43", 2 * i + 3);
    dot(x + 3, y - 12, ink, 2, 5);
    dot(x - 4, y - 5, "#30294a", 3, 6);
    for (let j = 0; j < 2; j++) {
      const start = noise(x + j) * 0.45;
      const glow =
        name === "windows"
          ? ease(t, start, start + 0.05) - ease(t, start + 0.43, start + 0.55)
          : 0.55 + 0.45 * Math.sin(seconds * 1.1 + x + j);
      const dark = ease(t, 0.08 + start * 0.4, 0.26 + start * 0.4) - ease(t, 0.73, 0.96);
      const power =
        name === "lateNight" ? glow * (1 - dark) : name === "eclipse" ? Math.max(glow, dark) : glow;
      const blackout =
        name === "deploy"
          ? ease(t, 0.35 + (0.42 * x) / 640, 0.42 + (0.42 * x) / 640) - ease(t, 0.92, 1)
          : 0;
      fade(power * (1 - blackout), () => dot(x + j * 3, y - 4, j ? gold : lilac, 2, 2));
    }
  }
}
