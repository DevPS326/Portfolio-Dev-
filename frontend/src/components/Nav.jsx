import { useEffect, useState } from 'react';
import { Scramble } from '../lib/motion';

const LINKS = [
  ['work', 'Work', '01'],
  ['experience', 'Experience', '02'],
  ['about', 'About', '03'],
  ['method', 'Method', '04'],
  ['journey', 'Journey', '05'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="skip" href="#work">Skip to work</a>
      <div className="nav-bar">
        <a href="#top" className="nav-name" aria-label="Dev Pratap Singh, back to top">
          Dev Pratap <em>Singh</em>
        </a>
        <nav aria-label="Sections" className={`nav-links ${open ? 'is-open' : ''}`}>
          {LINKS.map(([id, label, n]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              <Scramble text={label} /> <span className="nav-n">/{n}</span>
            </a>
          ))}
          <a href="/Dev_Pratap_Singh_Resume.pdf" target="_blank" rel="noreferrer" onClick={() => setOpen(false)}><Scramble text="Résumé" /> <span className="nav-n">/06</span></a>
        </nav>
        <a href="#contact" className="nav-cta"><Scramble text="Let’s talk" /> <span aria-hidden="true">↗</span></a>
        <button type="button" className="nav-menu" aria-expanded={open} aria-label="Menu" onClick={() => setOpen((v) => !v)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
