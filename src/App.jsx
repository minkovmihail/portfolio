import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import NavDock from './components/NavDock/NavDock.jsx';
import Starfield from './components/Starfield/Starfield.jsx';
import Home from './pages/Home/Home.jsx';
import About from './pages/About/About.jsx';
import Projects from './pages/Projects/Projects.jsx';
import Blog from './pages/Blog/Blog.jsx';

const pageTitles = {
  '/': 'Home',
  '/about': 'About',
  '/projects': 'Projects',
  '/blog': 'Blog',
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = `${pageTitles[pathname] ?? 'Page'} — Portfolio`;
  }, [pathname]);

  return (
    <div className="page">
      <Starfield />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <ScrollToTop />
      <NavDock />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>
      </main>
    </div>
  );
}
