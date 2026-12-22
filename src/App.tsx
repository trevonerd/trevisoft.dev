import { useState } from "react";
import { Footer } from "./components/Footer";
import { LogoMark } from "./components/LogoMark";
import { Planet } from "./components/Planet";
import { ProjectCard } from "./components/ProjectCard";
import { SectionLink } from "./components/SectionLink";
import { ThemeToggle } from "./components/ThemeToggle";
import { site } from "./content/site";

export function App() {
  const [dedication, setDedication] = useState(0);
  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#projects">
        Skip to projects
      </a>
      <header className="site-header">
        <LogoMark onDedication={() => setDedication((n) => n + 1)} />
        <a className="author" href={site.author.portfolio.href}>
          {site.author.name}
        </a>
        <a className="profile" href={site.author.github.href}>
          @trevonerd
        </a>
        <ThemeToggle />
      </header>

      <main>
        <section className="hero" aria-labelledby="page-title">
          <Planet dedication={dedication} />
          <div className="brand-stack">
            <h1 className="brand-title" id="page-title">
              {site.brand.name}
            </h1>

            <p className="brand-intro">{site.brand.intro}</p>
          </div>
        </section>

        <nav className="project-nav" aria-label="Project categories">
          {site.projectGroups.map((group) => (
            <SectionLink key={group.id} id={group.id} name={group.name} />
          ))}
        </nav>
        <section className="projects-section" aria-label="Projects" id="projects" tabIndex={-1}>
          {site.projectGroups.map((group) => (
            <section className="project-group" aria-labelledby={group.id} key={group.id}>
              <h2 id={group.id}>{group.name}</h2>
              {/* biome-ignore lint/a11y/noRedundantRoles: Safari needs this role when list markers are hidden. */}
              <ul className="project-list" role="list">
                {group.projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </ul>
            </section>
          ))}
        </section>
      </main>

      <Footer dedication={dedication} />
    </div>
  );
}
