import { recommendations, experience, faqs } from '../../content.js';
import './About.scss';

export default function About() {
  return (
    <div className="page__inner about">
      <header className="about__intro">
        <h1>About me</h1>
        <p>
          Placeholder biography. Use this space to tell your story in two or
          three paragraphs — where you are based, what drives you, and what
          you are looking for next.
        </p>
      </header>

      <section className="about__section" aria-labelledby="recommendations-heading">
        <h2 id="recommendations-heading" className="section-heading">
          Recommendations
        </h2>
        <div className="recommendations">
          {recommendations.map(({ quote, name, role }) => (
            <figure className="recommendations__item" key={name}>
              <blockquote>{quote}</blockquote>
              <figcaption>
                <strong>{name}</strong>
                <span>{role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="about__section" aria-labelledby="experience-heading">
        <h2 id="experience-heading" className="section-heading">
          Experience
        </h2>
        <ol className="timeline">
          {experience.map(({ period, role, org, summary }) => (
            <li className="timeline__item" key={`${period}-${role}`}>
              <span className="timeline__period">{period}</span>
              <h3 className="timeline__role">{role}</h3>
              <p className="timeline__org">{org}</p>
              <p className="timeline__summary">{summary}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="about__section" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="section-heading">
          FAQ
        </h2>
        <div className="faq">
          {faqs.map(({ question, answer }) => (
            <details className="faq__item" key={question}>
              <summary className="faq__question">{question}</summary>
              <p className="faq__answer">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
