import type { MouseEvent } from "react";

// Leave the fragment, history and scrolling to the browser. The ship only
// follows the distance the browser actually travels, including near the footer.
function launch(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey ||
    !window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches
  )
    return;
  const link = event.currentTarget;
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;
  const start = link.getBoundingClientRect();
  const heading = target.getBoundingClientRect();
  const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const origin = window.scrollY;
  const distance = Math.min(
    heading.top - margin,
    document.documentElement.scrollHeight - window.innerHeight - origin,
  );
  const x = start.left + start.width / 2;
  const y = start.top;
  const dx = heading.right + 22 - x;
  const dy = heading.top - distance + heading.height / 2 - y;
  const arc = Math.min(120, window.innerHeight * 0.14);
  document.querySelector(".section-ship")?.remove();
  const ship = document.createElement("span");
  ship.className = "section-ship";
  ship.ariaHidden = "true";
  ship.style.translate = `${x}px ${y}px`;
  document.body.append(ship);
  const started = performance.now();
  function frame(now: number) {
    if (!ship.isConnected) return;
    const t =
      Math.abs(distance) < 1 ? 1 : Math.min(1, Math.max(0, (window.scrollY - origin) / distance));
    const angle = (Math.atan2(dy - 4 * arc * (1 - 2 * t), dx) * 180) / Math.PI + 90;
    ship.style.translate = `${x + dx * t}px ${y + dy * t - 4 * arc * t * (1 - t)}px`;
    ship.style.rotate = `${angle}deg`;
    if (Math.abs(window.scrollY - origin - distance) < 1) {
      const landing = ship.animate(
        [
          { rotate: `${angle}deg` },
          { rotate: angle > 180 ? "360deg" : "0deg", scale: 1.15, offset: 0.3 },
          { rotate: angle > 180 ? "360deg" : "0deg", scale: 1, offset: 0.7, opacity: 1 },
          { rotate: angle > 180 ? "360deg" : "0deg", scale: 0, opacity: 0 },
        ],
        { duration: 600, easing: "ease-out" },
      );
      landing.onfinish = () => ship.remove();
    } else if (now - started < 1800) requestAnimationFrame(frame);
    else ship.remove();
  }
  requestAnimationFrame(frame);
}

export function SectionLink({ id, name }: { id: string; name: string }) {
  return (
    <a href={`#${id}`} onClick={launch}>
      {name}
    </a>
  );
}
