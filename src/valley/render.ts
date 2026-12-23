import { drizzle } from "./atmosphere";
import { observatory, trail, village } from "./land";
import { memories } from "./memories";
import { paponeRide } from "./papone";
import { clamp, ease, ink, pixels } from "./pixels";
import { sunset } from "./poems";
import { stories } from "./stories";

export function valleyDuration(name?: string) {
  if (name === "paponeRide") return 24000;
  return name && (name === "family" || Object.hasOwn(memories, name)) ? 23000 : 14500;
}
const behindRidge = new Set([
  "lunarCycle",
  "moon",
  "perseids",
  "aurora",
  "storm",
  "eclipse",
  "dragon",
  "cloudWhale",
]);

export function paintValley(
  ctx: CanvasRenderingContext2D,
  mountains: CanvasImageSource,
  clock: { elapsed: number; ambient: number },
  story: { name: string; seed: number } | undefined,
  left: number,
  width: number,
) {
  const t = clamp(clock.elapsed / valleyDuration(story?.name));
  const w = pixels(ctx, left, width, t, story?.seed ?? 0);
  const name = story?.name;
  const background = name && behindRidge.has(name);
  const draw = name && t < 1 ? (name === "paponeRide" ? paponeRide : stories[name]) : undefined;
  ctx.setTransform(1, 0, 0, 1, 0, 30);
  ctx.clearRect(0, -30, 640, 120);
  if (name === "painter") sunset(w);
  if (background) draw?.(w);
  ctx.drawImage(mountains, 0, 0);
  observatory(w, clock.ambient, name === "moon" || name === "perseids" || name === "howl", name);
  if (name === "eclipse") {
    w.fade(0.53 * (ease(t, 0.22, 0.46) - ease(t, 0.55, 0.78)), () =>
      w.dot(left, 29, ink, width, 61),
    );
  }
  trail(w);
  village(w, clock.ambient, name);
  if (name === "storm") drizzle(w);
  if (!background) draw?.(w);
}
