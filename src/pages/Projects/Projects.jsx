import { projects } from '../../content.js';
import './Projects.scss';

export default function Projects() {
  return (
    <div className="page__inner projects">
      <header className="projects__header">
        <h1>Projects</h1>
        <p>
          Placeholder intro. A one-line summary of the work below and what
          ties it together.
        </p>
      </header>

      <ul className="project-grid">
        {projects.map(({ title, year, description, tags }) => (
          <li key={title}>
            <article className="project-grid__card">
              <div className="project-grid__meta">
                <h2 className="project-grid__title">{title}</h2>
                <span className="project-grid__year">{year}</span>
              </div>
              <p className="project-grid__description">{description}</p>
              <ul className="project-grid__tags" aria-label="Technologies">
                {tags.map((tag) => (
                  <li className="project-grid__tag" key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
