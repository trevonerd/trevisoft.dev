// Reading order of the 16px cells in crew.png (eight columns).
export const atlas = [
  "cow",
  "heart",
  "fox",
  "fly",
  "star",
  "fire",
  "smoke",
  "box",
  "chute",
  "flower",
  "ghost",
  "hat",
  "bunny",
  "rover",
  "wheel",
  "wrench",
  "pizza",
  "whale",
  "alien",
  "balloon",
  "bolt",
  "rock",
  "portal",
  "streak",
  "beam",
] as const;
type Sprite = (typeof atlas)[number] | "ship" | "pilot" | "saucer" | "satellite" | "moustache";
// Both stages use a 100 × 64 coordinate system. Times are percentages of a scene.
type Cue = [
  time: number,
  x: number,
  y: number,
  scale?: number,
  angle?: number,
  opacity?: number,
  stretch?: number,
];
function actor(sprite: Sprite, size: number, ...cues: Cue[]) {
  const frames = cues.map(([time, x, y, scale = 1, angle = 0, opacity = 1, stretch = 1]) => ({
    offset: time / 100,
    opacity: scale === 0 ? 0 : opacity,
    transform: `translate(${(x * 100) / size - 50}%,${(y * 100) / size - 50}%) rotate(${angle}deg) scale(${scale * stretch},${scale})`,
  }));
  // Hold invisible frames outside the cue range. Otherwise the browser
  // interpolates from the untransformed sprite in the corner of the stage.
  const hidden = { opacity: 0, transform: "scale(0)" };
  const first = frames[0],
    last = frames.at(-1);
  if (first && first.offset > 0) frames.unshift({ ...first, opacity: 0 });
  if (last && last.offset < 1) frames.push({ ...last, opacity: 0 });
  if (frames[0]?.offset !== 0) frames.unshift({ ...hidden, offset: 0 });
  if (frames.at(-1)?.offset !== 1) frames.push({ ...hidden, offset: 1 });
  return { sprite, size, frames };
}
export type Scene = ReturnType<typeof actor>[];
const spark = (t: number, x: number, y: number) =>
  actor("star", 10, [t, x, y, 0], [t + 5, x, y, 1, 45], [t + 12, x, y, 0, 90]);
export const sky = {
  jump: [
    ...[21, 27, 33].map((y) =>
      actor("streak", 18, [5, 0, y, 0], [10, 17, y, 0.6, 0, 1, 3], [16, 23, y, 0]),
    ),
    actor(
      "portal",
      19,
      [0, 25, 27, 0],
      [7, 25, 27, 1.3, 0, 1, 0.4],
      [18, 25, 27, 1, 0, 0.7, 0.25],
      [22, 25, 27, 0],
    ),
    actor(
      "ship",
      12,
      [8, 22, 27, 0, 90],
      [12, 36, 27, 0.55, 90, 1, 0.55],
      [19, 49, 26, 1, 80],
      [32, 55, 22, 1, 65],
      [54, 59, 23, 1, 98],
      [68, 58, 24, 1, 90],
      [77, 54, 24, 1, 90],
      [82, 63, 24, 1, 90],
      [86, 96, 24, 0.35, 90, 0],
    ),
    actor(
      "portal",
      19,
      [67, 79, 24, 0],
      [78, 79, 24, 1.2, 0, 1, 0.45],
      [88, 79, 24, 1.4, 0, 1, 0.3],
      [93, 79, 24, 0],
    ),
    actor("streak", 28, [79, 55, 24, 0], [84, 71, 24, 1, 0, 1, 2], [90, 93, 24, 0]),
    spark(85, 79, 24),
  ],
  cloak: [
    actor(
      "saucer",
      15,
      [0, 68, 17, 0.8, 0, 0],
      [7, 68, 17, 1, 0, 0.3],
      [11, 68, 17, 1, 0, 0.1],
      [22, 68, 18, 1],
      [32, 61, 24, 1, -14],
      [48, 41, 23, 1, -5],
      [59, 36, 20, 1, 9],
      [68, 37, 21],
      [74, 32, 21, 1, -10],
      [78, 104, 17, 0.6, 0, 0, 4],
    ),
    actor("streak", 16, [5, 68, 13, 0], [12, 68, 17, 1], [21, 68, 21, 0]),
    actor(
      "beam",
      21,
      [29, 59, 28, 0],
      [34, 58, 33, 1, 0, 0.34],
      [48, 41, 33, 1, 0, 0.45],
      [55, 38, 27, 0],
    ),
    actor("streak", 24, [74, 32, 21, 0], [77, 65, 19, 1, -3, 1, 3], [83, 101, 17, 0]),
  ],
  repair: [
    actor(
      "satellite",
      14,
      [0, 15, 34, 0],
      [25, 44, 28, 1, 30],
      [54, 48, 30, 1, 38],
      [60, 49, 28, 1, 0],
      [75, 63, 18, 1, -15],
      [99, 92, 10, 0, -15],
    ),
    actor(
      "pilot",
      11,
      [5, 90, 48, 0, -90],
      [35, 59, 34, 1, -12],
      [56, 58, 33],
      [64, 60, 37, 1, 35],
      [96, 74, 55, 0, 280],
    ),
    actor(
      "wrench",
      14,
      [30, 60, 35, 0],
      [41, 53, 32, 1, 10],
      [46, 53, 32, 1, -40],
      [51, 53, 32, 1, 10],
      [56, 53, 32, 1, -40],
      [67, 61, 37, 0, 100],
    ),
    spark(55, 49, 26),
  ],
  pizza: [
    actor(
      "pizza",
      20,
      [0, 5, 21, 0],
      [25, 42, 26, 1, 100],
      [52, 51, 30, 1, 270],
      [62, 56, 30, 0, 360],
    ),
    actor(
      "alien",
      14,
      [11, 88, 45, 0],
      [38, 66, 34, 1, -20],
      [56, 60, 30],
      [63, 59, 30, 1.45],
      [70, 60, 32, 1],
      [84, 66, 29, 1, 25],
      [100, 91, 14, 0, 170],
    ),
  ],
  whale: [
    actor(
      "whale",
      23,
      [0, 3, 44, 0, -25],
      [30, 35, 30, 1, -10],
      [48, 50, 29],
      [66, 67, 31, 1, 12],
      [100, 99, 49, 0, 35],
    ),
    ...[-1, 0, 1].map((n) =>
      actor(
        "star",
        11,
        [42, 49, 26, 0],
        [52, 54 + n * 8, 9 + 4 * Math.abs(n), 1, 120],
        [67, 65 + n * 15, 29, 0, 300],
      ),
    ),
  ],
  meteor: [
    actor(
      "rock",
      20,
      [0, 4, 8, 0],
      [35, 45, 26, 1, 260],
      [46, 51, 30, 1.2, 360],
      [48, 51, 30, 0, 380],
    ),
    actor("bolt", 26, [35, 56, 11, 0], [44, 54, 21, 1], [48, 53, 25, 0]),
    spark(43, 51, 30),
    ...[-2, -1, 0, 1, 2].map((n) =>
      actor(
        "rock",
        8,
        [48, 51, 30, 0.8],
        [65, 62 + n * 3, 30 + n * 8, 1, 140],
        [95, 89 + n * 5, 31 + n * 15, 0, 490],
      ),
    ),
  ],
  rescue: [
    actor(
      "pilot",
      11,
      [0, 5, 47, 0],
      [30, 38, 37, 1, 310],
      [50, 44, 36, 1, 355],
      [59, 45, 37, 1, 360],
      [68, 48, 32, 1, 380],
      [100, 70, 2, 0, 350],
    ),
    actor(
      "balloon",
      17,
      [30, 79, 10, 0],
      [48, 50, 25, 1, -15],
      [59, 45, 26],
      [68, 48, 21, 1, 15],
      [100, 70, -8, 0],
    ),
  ],
  race: [
    ...[0, 1].map((i) =>
      actor(
        i ? "saucer" : "ship",
        11,
        [0, 5, 23 + i * 15, 0, 90 - i * 90],
        [20, 25, 23 + i * 15, 1, 90 - i * 90],
        [38, 23, 23 + i * 15, 1, 90 - i * 90],
        [51, 58 - i * 13, 23 + i * 15, 1, 90 - i * 90],
        [67, 66 + i * 17, 23 + i * 15, 1, 90 - i * 90],
        [81 - i * 9, 99, 23 + i * 15, 0, 90 - i * 90],
      ),
    ),
    spark(28, 27, 31),
    spark(62, 80, 34),
    spark(69, 84, 41),
  ],
  bounce: [
    actor(
      "pilot",
      12,
      [0, 19, 6, 0, -70],
      [26, 37, 40, 1, 0],
      [29, 38, 42, 0.75, 0, 1, 1.5],
      [46, 50, 15, 1, 190],
      [60, 59, 34, 1, 360],
      [64, 60, 36, 0.75, 360, 1, 1.45],
      [82, 71, 22, 1, 400],
      [100, 89, 29, 0, 470],
    ),
    spark(25, 36, 45),
    spark(60, 60, 40),
  ],
  disguise: [
    actor(
      "alien",
      19,
      [0, 47, 32, 0],
      [25, 47, 32, 1],
      [52, 47, 32, 1],
      [60, 47, 32, 1.15, -7],
      [69, 47, 32, 1, 7],
      [79, 47, 32, 1],
      [97, 47, 32, 0, 360],
    ),
    actor(
      "moustache",
      13,
      [15, 94, 15, 0, -180],
      [43, 55, 30, 1, -30],
      [52, 47, 35],
      [60, 47, 35, 1.15, -7],
      [69, 47, 35, 1, 7],
      [79, 47, 35, 1],
      [97, 47, 32, 0, 360],
    ),
    spark(52, 37, 31),
    spark(62, 56, 26),
  ],
} satisfies Record<string, Scene>;
