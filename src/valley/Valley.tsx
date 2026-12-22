import { useEffect, useRef } from "react";
import { paintValley, valleyDuration } from "./render";
export function Valley({
  story,
  stopped,
}: {
  story?: { name: string; seed: number };
  stopped: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const time = useRef({ elapsed: 0, ambient: 0, story });
  useEffect(() => {
    const clock = time.current;
    if (clock.story !== story) {
      clock.elapsed = 0;
      clock.story = story;
    }
    const canvas = ref.current;
    if (!canvas || !window.ResizeObserver) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const mountains = new Image();
    let idle = 0,
      frame = 0,
      previous = 0;

    let left = 0,
      width = 640;
    function paint() {
      if (!ctx || !canvas || !mountains.naturalWidth) return;
      paintValley(ctx, mountains, clock, story, left, width);
      if (!canvas.dataset.ready) canvas.dataset.ready = "true";
    }
    function tick(now: number) {
      if (stopped) return;
      const delta = previous ? now - previous : 0;
      const active = story && clock.elapsed < valleyDuration(story.name);
      if (!previous || delta >= (active ? 1000 / 30 - 1 : 125)) {
        previous = now;
        clock.elapsed += Math.min(delta, 150);
        clock.ambient += Math.min(delta, 150) / 1000;
        paint();
      }
      if (active) frame = requestAnimationFrame(tick);
      else
        idle = window.setTimeout(() => {
          frame = requestAnimationFrame(tick);
        }, 125);
    }
    const resize = new ResizeObserver(() => {
      width = Math.min(
        640,
        Math.round(
          canvas.parentElement?.clientWidth
            ? (640 * canvas.parentElement.clientWidth) / canvas.clientWidth
            : 640,
        ),
      );
      left = Math.round((640 - width) * 0.78);
      paint();
    });
    resize.observe(canvas.parentElement ?? canvas);
    mountains.onload = () => {
      paint();
      tick(performance.now());
    };
    mountains.src = "/assets/valley.png";
    return () => {
      mountains.onload = null;
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(idle);
    };
  }, [story, stopped]);
  return (
    <canvas
      ref={ref}
      width={640}
      height={120}
      className={story ? "performance" : undefined}
      data-scene={story?.name}
    />
  );
}
