import { experience, faqs } from '../../content.js';
import './About.scss';

export default function About() {
  return (
    <div className="page__inner about">
      <header className="about__intro">
        <h1>About me</h1>
        <div className="about__portrait" role="img" aria-label="Portrait placeholder" />
        <p>
          I'm a Senior Software Engineer with over 15 years of experience building web applications, from complex enterprise platforms to customer-facing products. Throughout my career, I've worked with a wide range of technologies, including React, Angular, Ember.js and Node.js, taking on challenges across frontend architecture, full-stack development and application modernization.
        </p> 
        <p>
          I enjoy solving difficult technical problems, exploring different approaches and turning complex requirements into effective, maintainable solutions. I'm particularly interested in software architecture, scalable frontend applications and emerging development tools. I also actively incorporate agentic AI tools such as OpenCode and Claude Code into my workflow, combining their capabilities with practical engineering experience and technical judgment.
        </p>
        <p>
          I'm currently exploring new professional opportunities where I can combine hands-on development with architectural thinking and technical consulting. I enjoy working on challenging projects, sharing knowledge and helping teams make sound technical decisions. My preferred direction is to continue growing as a technical expert while remaining closely involved in building software.
        </p>
      </header>

      <section className="about__section" aria-labelledby="experience-heading">
        <h2 id="experience-heading" className="section-heading">
          Experience
        </h2>
        <ol className="timeline">
          {experience.map(({ period, role, org, summary, stack }) => (
            <li className="timeline__item" key={`${period}-${role}`}>
              <span className="timeline__period">{period}</span>
              <h3 className="timeline__role">{role}</h3>
              <p className="timeline__org">{org}</p>
              {stack && <p className="timeline__stack">{stack}</p>}
              <p className="timeline__summary">{summary}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="about__section" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="section-heading">
          Frequently asked questions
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