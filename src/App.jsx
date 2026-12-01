import { useEffect, useState } from 'react';
import { useLang } from './lang.jsx';
import TopBar from './components/TopBar.jsx';
import Lattice from './components/Lattice.jsx';
import Terminal from './components/Terminal.jsx';
import Profile from './components/Profile.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

const SECTIONS = ['terminal', 'profile', 'projects', 'contact'];

export default function App() {
  const { t } = useLang();
  const [active, setActive] = useState('terminal');

  // Highlight the tab of the section currently in the middle of the screen.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    SECTIONS.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">{t.skip}</a>
      <Lattice />
      <TopBar active={active} />
      <main id="main-content">
        <Terminal />
        <Profile />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
