import Starfield from '../Starfield/Starfield.jsx';
import './Hero.scss';

const linkedInIcon = (
  <path
    fill="currentColor"
    d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037c-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85c3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.06 2.06 0 0 1-2.063-2.065a2.064 2.064 0 1 1 2.063 2.065m1.782 13.019H3.555V9h3.564zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"
  />
);

const whatsappIcon = (
  <path
    fill="currentColor"
    d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967c-.273-.099-.471-.148-.67.15c-.197.297-.767.966-.94 1.164c-.173.199-.347.223-.644.075c-.297-.15-1.255-.463-2.39-1.475c-.883-.788-1.48-1.761-1.653-2.059c-.173-.297-.018-.458.13-.606c.134-.133.298-.347.446-.52s.198-.298.298-.497c.099-.198.05-.371-.025-.52s-.669-1.612-.916-2.207c-.242-.579-.487-.5-.669-.51a13 13 0 0 0-.57-.01c-.198 0-.52.074-.792.372c-.272.297-1.04 1.016-1.04 2.479c0 1.462 1.065 2.875 1.213 3.074s2.096 3.2 5.077 4.487c.709.306 1.262.489 1.694.625c.712.227 1.36.195 1.871.118c.571-.085 1.758-.719 2.006-1.413s.248-1.289.173-1.413c-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214l-3.741.982l.998-3.648l-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884c2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.9 11.9 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413"
  />
);

/**
 * Full-viewport hero: night-sky atmosphere, availability line, short title
 * and one-line intro, contact CTA buttons and the achievements deck stage
 * (rendered as children so it sits inside the hero, right under the CTAs).
 */
export default function Hero({ children }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__atmosphere" aria-hidden="true">
        <Starfield />
        <span className="hero__beam" />
        <span className="hero__horizon" />
      </div>

      <div className="hero__content">
        <p className="hero__availability">
          <span className="hero__availability-dot" aria-hidden="true" />
          Available for new opportunities
        </p>

        <h1 id="hero-title" className="hero__title">
          Frontend Engineer
        </h1>

        <p className="hero__intro">
          I&apos;m <strong>Your Name</strong>, specializing in React,
          TypeScript and everything frontend.
        </p>

        <div className="hero__actions">
          <a
            className="hero__cta hero__cta--primary"
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              className="hero__cta-icon"
              viewBox="0 0 24 24"
              width="1em"
              height="1em"
              aria-hidden="true"
            >
              {linkedInIcon}
            </svg>
            Connect
          </a>
          <a
            className="hero__cta hero__cta--ghost"
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              className="hero__cta-icon"
              viewBox="0 0 24 24"
              width="1em"
              height="1em"
              aria-hidden="true"
            >
              {whatsappIcon}
            </svg>
            Send a message
          </a>
        </div>
      </div>

      {children}
    </section>
  );
}
