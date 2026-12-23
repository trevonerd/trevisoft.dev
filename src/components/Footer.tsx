import { useEffect, useRef } from "react";
import { site } from "../content/site";
import { ActionButton } from "./ActionButton";

function PaponeMoon() {
  const moon = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = moon.current;
    if (!node || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || entry.intersectionRatio < 0.9) return;
        node.dataset.visible = "true";
        observer.disconnect();
      },
      { threshold: 0.9 },
    );
    node.dataset.visible = "false";
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={moon}
      role="img"
      aria-label="Papone’s moon with the Trevisoft moustache"
      className="papone-moon"
    />
  );
}

export function Footer({ dedication }: { dedication: number }) {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-about">
          <h2 id="about" tabIndex={-1}>
            <a href="/animations/" aria-label="Animation gallery" title="Animation gallery">
              <img src="/assets/moustache.svg" alt="" width="50" height="29" />
            </a>
            {site.brand.name}
          </h2>
          <p>{site.brand.about}</p>
          <a className="back-to-top" href="#top">
            <img
              className="back-to-top__ship"
              src="/assets/ship.png"
              alt=""
              width="24"
              height="24"
            />
            Back to top
          </a>
        </div>
        <nav className="footer-column" aria-labelledby="footer-profile">
          <h3 id="footer-profile">Profile</h3>
          <ActionButton action={site.author.portfolio} variant="footer" />
          <ActionButton action={site.author.github} variant="footer" />
        </nav>
        <nav className="footer-column" aria-labelledby="footer-contact">
          <h3 id="footer-contact">Contact</h3>
          {site.connectLinks.map((link) => (
            <ActionButton action={link} key={link.label} variant="footer" />
          ))}
        </nav>
      </div>
      <div className="footer-horizon">
        <div className="footer-lake">{dedication > 0 && <PaponeMoon key={dedication} />}</div>
      </div>
    </footer>
  );
}
