import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { memories } from "../valley/memories";
import { valleyDuration } from "../valley/render";
import { stories } from "../valley/stories";
import { Valley } from "../valley/Valley";
import { atlas, type Scene, sky } from "./scenes";

type Stage = "sky" | "valley";
type SkyVisit = { stage: "sky"; name: string; cast: Scene };
type Visit = SkyVisit | { stage: "valley"; name: string; seed: number };

function deck<T>(scenes: Record<string, T>) {
  const entries = Object.entries(scenes);
  let remaining: typeof entries = [];
  let previous = "";
  return () => {
    if (!remaining.length) remaining = entries.slice();
    let index = Math.floor(Math.random() * remaining.length);
    if (remaining.length > 1 && remaining[index]?.[0] === previous)
      index = (index + 1) % remaining.length;
    const next = remaining.splice(index, 1)[0];
    if (!next) throw new Error("Empty stage");
    previous = next[0];
    return next;
  };
}

function spriteStyle({ sprite, size }: Scene[number]) {
  const cells: readonly string[] = atlas;
  const index = cells.indexOf(sprite);
  const width = `${size}%`;
  if (index < 0)
    return {
      width,
      backgroundImage: `url(/assets/${sprite}.${sprite === "moustache" ? "svg" : "png"})`,
    };
  return {
    width,
    backgroundImage: "url(/assets/crew.png)",
    backgroundSize: "800% 400%",
    backgroundPosition: `${((index % 8) * 100) / 7}% ${(Math.floor(index / 8) * 100) / 3}%`,
  };
}

function Performance({ visit, stopped }: { visit: SkyVisit; stopped: boolean }) {
  const stage = useRef<HTMLSpanElement>(null);
  const players = useRef<Animation[]>([]);
  useEffect(() => {
    const node = stage.current;
    if (!node?.animate) return;
    players.current = visit.cast.flatMap(({ frames }, i) => {
      const actor = node.children.item(i);
      return actor ? [actor.animate(frames, { duration: 9600 })] : [];
    });
    return () => {
      for (const player of players.current) player.cancel();
    };
  }, [visit]);
  useEffect(() => {
    for (const player of players.current) {
      if (player.playState === "finished") continue;
      if (stopped) player.pause();
      else if (player.playState === "paused") player.play();
    }
  }, [stopped]);
  return (
    <span aria-hidden="true" className="performance" data-scene={visit.name} ref={stage}>
      {visit.cast.map((actor, index) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: Each scene is a fixed cast remounted as a unit.
          key={index}
          className="actor"
          style={spriteStyle(actor)}
        />
      ))}
    </span>
  );
}

export function Planet({ dedication }: { dedication: number }) {
  const scene = useRef<HTMLDivElement>(null);
  const [draw] = useState(() => ({
    sky: deck(sky),
    valley: deck(stories),
    memory: deck(memories),
  }));
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(true);
  const [visit, setVisit] = useState<Visit | null>(null);
  useEffect(() => {
    const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!motion) return;
    const sync = () => setReduced(motion.matches);
    sync();
    motion.addEventListener?.("change", sync);
    return () => motion.removeEventListener?.("change", sync);
  }, []);
  useEffect(() => {
    const node = scene.current?.closest(".hero");
    if (!node || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry?.isIntersecting ?? false),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const stopped = paused || !visible || reduced;
  const play = useCallback(
    (stage: Stage) => {
      if (stage === "valley") {
        const [name] = draw.valley();
        setVisit({ stage, name, seed: Math.random() });
      } else {
        const [name, cast] = draw.sky();
        setVisit({ stage, name, cast });
      }
      setPaused(false);
    },
    [draw],
  );
  const lastDedication = useRef(0);
  useEffect(() => {
    if (dedication === lastDedication.current) return;
    lastDedication.current = dedication;
    if (reduced) return;
    const [name] = draw.memory();
    setVisit({ stage: "valley", name, seed: Math.random() });
  }, [dedication, draw, reduced]);
  const countdown = useRef<{ visit: Visit | null; remaining: number }>({
    visit: null,
    remaining: 2300,
  });
  useEffect(() => {
    if (stopped) return;
    const stage = visit?.stage === "valley" ? "sky" : "valley";
    const clock = countdown.current;
    if (visit !== clock.visit) {
      clock.visit = visit;
      clock.remaining =
        (visit?.stage === "valley" ? valleyDuration(visit.name) : 9600) +
        1100 +
        Math.random() * 1800;
    }
    const start = performance.now();
    const timer = window.setTimeout(() => play(stage), clock.remaining);
    return () => {
      clock.remaining = Math.max(0, clock.remaining - (performance.now() - start));
      window.clearTimeout(timer);
    };
  }, [play, stopped, visit]);
  const label = paused ? "Resume animation" : "Pause animation";
  return (
    <>
      <div className="space" ref={scene} data-stopped={stopped}>
        <button
          type="button"
          className="planet"
          disabled={reduced}
          aria-label="Call a space visitor"
          title="Call a space visitor"
          onClick={() => play("sky")}
        >
          <span className="system">
            <span className="rings" />
            <span className="globe">
              <img src="/assets/saturn.png" alt="" width="120" height="120" />
            </span>
            <span className="rings foreground" />
            <img className="satellite" src="/assets/satellite.png" width="45" height="27" alt="" />
          </span>
          {!reduced && visit?.stage === "sky" && (
            <Performance key={visit.name} visit={visit} stopped={stopped} />
          )}
        </button>
        <button
          type="button"
          className="pause"
          aria-label={label}
          title={label}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play aria-hidden size={16} /> : <Pause aria-hidden size={16} />}
        </button>
      </div>
      <div className="ridge" data-stopped={stopped}>
        <button
          type="button"
          className="valley"
          disabled={reduced}
          aria-label="Play a scene in the valley"
          title="Play a scene in the valley"
          onClick={() => play("valley")}
        >
          <Valley
            story={!reduced && visit?.stage === "valley" ? visit : undefined}
            stopped={stopped}
          />
        </button>
      </div>
    </>
  );
}
