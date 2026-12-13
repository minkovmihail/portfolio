import { projects } from '../../content.js';
import './Projects.scss';

/**
 * Card grid of projects, like the reference: each card links out to the
 * live site and shows a screenshot, title, year and one-line summary.
 */
export default function Projects() {
  return (
    <div className="page__inner projects">
      <h1 className="visually-hidden">Projects</h1>

      <ul className="project-grid">
        {projects.map(({ title, year, description, link }) => (
          <li key={title}>
            <a
              className="project-grid__card"
              href={link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="project-grid__screenshot" aria-hidden="true">
                <span className="project-grid__screenshot-label">
                  {title}
                </span>
              </div>
              <div className="project-grid__body">
                <span className="project-grid__meta">
                  <span className="project-grid__title">{title}</span>
                  <span className="project-grid__year">{year}</span>
                </span>
                <span className="project-grid__description">
                  {description}
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}