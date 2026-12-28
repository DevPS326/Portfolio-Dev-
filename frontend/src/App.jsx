import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { Proof, About, Method, Journey } from './components/Sections';
import { MotionProvider, Scramble } from './lib/motion';
import { useReveal } from './lib/motionContext';
import { person } from './data/site';

function Page() {
  useReveal();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Proof />
        <Work />
        <Experience />
        <About />
        <Method />
        <Journey />
        <Contact />
      </main>
      <footer className="footer">
        <p className="footer-name">{person.first} <em>{person.last}.</em></p>
        <div className="footer-row">
          <p className="label">© 2026 · Built and tested by hand · Always evolving</p>
          <p className="label"><Scramble text="Dhanbad, India → anywhere" /></p>
        </div>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <MotionProvider>
      <Page />
    </MotionProvider>
  );
}
