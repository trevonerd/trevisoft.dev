import {
  ArrowLeft,
  ChevronDown,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Performance } from "./components/Planet";
import { type Scene, sky } from "./components/scenes";
import { ThemeToggle } from "./components/ThemeToggle";
import { duels } from "./valley/duels";
import { devStories, games } from "./valley/games";
import { memories } from "./valley/memories";
import { outdoors } from "./valley/outdoors";
import { paintValley, valleyDuration } from "./valley/render";
import { stories } from "./valley/stories";
import { television } from "./valley/television";
import "./styles.css";
import "./gallery.css";

const titles: Record<string, string> = {
  greyVisitor: "A Grey in the Valley",
  lunarCycle: "Phases of the Moon",
  daftPunk: "Daft Punk",
  wildheart: "World of Warcraft",
  overtime: "Overwatch",
  coaster: "Loop the loop",
  fletcher: "Murder, She Wrote",
  kitt: "KITT · Turbo Boost",
  streetDuel: "Ryu vs Blanka",
  iceAndFire: "Sub-Zero vs Scorpion",
  aTeam: "The A-Team",
  smurfs: "The Smurfs",
  roboCop: "RoboCop",
  daniAndMarti: "Dani & Marti",
  paponeRide: "Papone",
  forager: "Porcini hunt",
  bologna: "Bologna · Tortellini rain",
};
const groups = {
  "TV & games": { ...television, ...duels, ...games, ...devStories },
  Outdoors: { ...outdoors, forager: true },
  Memories: { ...memories, paponeRide: true },
};
const valleyNames = [
  "coaster",
  "fletcher",
  ...Object.keys(stories).filter((n) => n !== "coaster" && n !== "fletcher"),
  "paponeRide",
];
const scenes = [
  ...valleyNames.map((name) => ({
    name,
    category:
      Object.entries(groups).find(([, items]) => Object.hasOwn(items, name))?.[0] ?? "Valley",
    cast: undefined as Scene | undefined,
  })),
  ...Object.entries(sky).map(([name, cast]) => ({ name, category: "Space", cast })),
].map((s) => ({
  ...s,
  id: (s.cast ? "space-" : "") + s.name,
  title: titles[s.name] ?? s.name.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()),
}));
const categories = ["All", ...Object.keys(groups), "Valley", "Space"];
type Entry = (typeof scenes)[number];

function Player({ scene, next }: { scene: Entry; next: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const space = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [time, setTime] = useState(0);
  const duration = scene.cast ? 9600 : valleyDuration(scene.name);
  const [mountains, setMountains] = useState<HTMLImageElement>();
  useEffect(() => {
    const image = new Image();
    image.onload = () => setMountains(image);
    image.src = "/assets/valley.png";
  }, []);
  useEffect(() => {
    if (paused) return;
    let frame = 0,
      last = performance.now();
    function tick(now: number) {
      if (now - last >= 32) {
        elapsed.current = (elapsed.current + Math.min(now - last, 120)) % duration;
        last = now;
        setTime(elapsed.current);
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused, duration]);
  useEffect(() => {
    if (scene.cast) {
      for (const player of space.current?.getAnimations({ subtree: true }) ?? []) {
        player.pause();
        player.currentTime = time;
      }
    } else {
      const ctx = canvas.current?.getContext("2d");
      if (ctx && mountains)
        paintValley(
          ctx,
          mountains,
          { elapsed: time, ambient: time / 1000 },
          { name: scene.name, seed: 0.5 },
          240,
          260,
        );
    }
  }, [scene, time, mountains]);
  function seek(ms: number, stop: boolean) {
    elapsed.current = ms;
    setTime(ms);
    setPaused(stop);
  }
  return (
    <section className="screen" aria-label="Player">
      <div className="projection">
        {scene.cast ? (
          <div className="orbit" ref={space}>
            <img src="/assets/saturn.png" alt="" />
            <Performance visit={{ stage: "sky", name: scene.name, cast: scene.cast }} stopped />
          </div>
        ) : (
          <canvas ref={canvas} width="640" height="120" aria-label={scene.title} />
        )}
      </div>
      <div className="transport">
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play" : "Pause"}
        >
          {paused ? <Play /> : <Pause />}
        </button>
        <button type="button" onClick={() => seek(0, false)} aria-label="Replay">
          <RotateCcw />
        </button>
        <input
          type="range"
          min="0"
          max={duration}
          step="1"
          value={time}
          aria-label="Timeline"
          onChange={(e) => seek(e.target.valueAsNumber, true)}
        />
        <span>
          {(time / 1000).toFixed(1)} / {duration / 1000}s
        </span>
        <button type="button" onClick={next} aria-label="Next scene">
          <SkipForward />
        </button>
      </div>
    </section>
  );
}

function Gallery() {
  const [category, filter] = useState("All");
  const [expanded, expand] = useState(false);
  const [scene, select] = useState(
    () => scenes.find((s) => s.id === location.hash.slice(1)) ?? scenes[0],
  );
  const list = scenes.filter((s) => category === "All" || s.category === category);
  if (!scene) return null;
  function choose(entry?: Entry) {
    if (!entry) return;
    select(entry);
    history.replaceState(null, "", `#${entry.id}`);
  }
  return (
    <main className={expanded ? "gallery expanded" : "gallery"}>
      <header>
        <a href="/">
          <ArrowLeft size={17} /> Trevisoft
        </a>
        <ThemeToggle />
      </header>
      <h1>Animation room</h1>
      <div className="gallery-layout">
        <div className="player-panel">
          <Player
            key={scene.id}
            scene={scene}
            next={() => choose(list[(list.indexOf(scene) + 1) % list.length])}
          />
          <div className="caption">
            <div>
              <small>{scene.category}</small>
              <h2>{scene.title}</h2>
            </div>
            <button
              type="button"
              aria-label={expanded ? "Shrink" : "Enlarge"}
              onClick={() => expand(!expanded)}
            >
              {expanded ? <Minimize2 /> : <Maximize2 />}
            </button>
          </div>
        </div>
        <aside>
          <div className="library">
            <strong>{list.length} scenes</strong>
            <div className="category-select">
              <select
                aria-label="Category"
                value={category}
                onChange={(e) => {
                  const value = e.target.value;
                  filter(value);
                  if (value !== "All" && scene.category !== value)
                    choose(scenes.find((s) => s.category === value));
                }}
              >
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" size={16} />
            </div>
          </div>
          <div className="playlist">
            {list.map((entry, i) => (
              <button
                type="button"
                key={entry.id}
                aria-pressed={scene === entry}
                onClick={() => choose(entry)}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {entry.title}
                {scene === entry && <Play size={15} />}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root") as HTMLElement).render(<Gallery />);
