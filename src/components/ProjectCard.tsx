import type { Project } from "../content/site";
import { ActionButton } from "./ActionButton";
export function ProjectCard({ project }: { project: Project }) {
  return (
    <li className={`project-card project-card--${project.accent}`} id={project.id}>
      <img
        className="cover"
        width="176"
        height="78"
        src={`/assets/${project.id}.png`}
        loading={project.kind === "WoW Addon" || project.id === "tinami" ? "eager" : "lazy"}
        alt=""
      />
      <div className="project-card__body">
        <span className="project-card__kind">
          {project.kind}
          {project.status && <strong>{project.status}</strong>}
        </span>
        <h3>{project.name}</h3>
        <p className="project-card__description">{project.description}</p>
      </div>
      <div className="project-card__actions">
        <ActionButton action={project.primaryAction} variant="primary" />
        {project.secondaryActions.map((action) => (
          <ActionButton action={action} key={action.href} />
        ))}
      </div>
    </li>
  );
}
