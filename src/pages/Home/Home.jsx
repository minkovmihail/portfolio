import Hero from '../../components/Hero/Hero.jsx';
import Carousel from '../../components/Carousel/Carousel.jsx';
import { achievements } from '../../content.js';

export default function Home() {
  return (
    <Hero>
      <div className="hero__achievements">
        <h2 className="hero__achievements-title">
          <span aria-hidden="true" />
          Achievements (swipe to view)
          <span aria-hidden="true" />
        </h2>
        <div className="hero__achievements-stage">
          <Carousel items={achievements} />
        </div>
      </div>
    </Hero>
  );
}