import Button from '../Button/Button.jsx';
import './Hero.scss';

/**
 * Full-viewport hero: night-sky atmosphere, availability pill, fluid title
 * and pill CTA buttons.
 */
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__atmosphere" aria-hidden="true">
        <div className="hero__glow" />
        <div className="hero__stars hero__stars--far" />
        <div className="hero__stars" />
        <div className="hero__beam" />
        <div className="hero__horizon" />
      </div>

      <div className="hero__content">
        <p className="hero__pill">Available for new projects</p>

        <h1 className="hero__title">
          Hi, I&apos;m <span className="hero__title-accent">Your Name</span>
          <br />
          I build things for the web
        </h1>

        <p className="hero__intro">
          Frontend engineer placeholder text describing what you do, the
          problems you enjoy solving, and the tools you reach for along the
          way. Swap this in with your own story.
        </p>

        <div className="hero__actions">
          <Button to="/projects" variant="solid">
            View projects
          </Button>
          <Button to="/about" variant="outline">
            About me
          </Button>
        </div>
      </div>
    </section>
  );
}
