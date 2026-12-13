import Hero from '../../components/Hero/Hero.jsx';
import Carousel from '../../components/Carousel/Carousel.jsx';
import { achievements } from '../../content.js';
import './Home.scss';

export default function Home() {
  return (
    <>
      <Hero />

      <section className="home__achievements" aria-labelledby="achievements-heading">
        <div className="home__achievements-inner">
          <h2 id="achievements-heading" className="section-heading">
            Selected achievements
          </h2>
          <Carousel items={achievements} />
        </div>
      </section>
    </>
  );
}
