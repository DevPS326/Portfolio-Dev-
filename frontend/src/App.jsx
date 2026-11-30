import React, { lazy, Suspense, useEffect, useState } from 'react';
import Hero from './components/Hero/Hero';
import './components/DarkVeil/DarkVeil.css';
import About from './components/About/About';
import Navbar from './components/Navbar/Navbar';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Projects from './components/Projects/Projects';

// The animated WebGL background is decorative: load it after the first paint, in its own
// chunk, and skip it for visitors who ask for reduced motion.
const DarkVeil = lazy(() => import('./components/DarkVeil/DarkVeil'));

function useDeferredVeil() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const start = () => setShow(true);
    const id = 'requestIdleCallback' in window ? window.requestIdleCallback(start, { timeout: 1500 }) : window.setTimeout(start, 600);
    return () => ('cancelIdleCallback' in window ? window.cancelIdleCallback(id) : window.clearTimeout(id));
  }, []);
  return show;
}

const App = () => {
  const showVeil = useDeferredVeil();
  return (
    <div className="app-root">
      {showVeil && (
        <Suspense fallback={null}>
          <DarkVeil hueShift={0} noiseIntensity={0.02} scanlineIntensity={0.05} speed={0.5} scanlineFrequency={0.02} warpAmount={0.05} />
        </Suspense>
      )}
      <Navbar/>
      <Hero />
      <Projects/>
      <About/>
      <Contact/>
      <Footer/>
    </div>
  );
};

export default App;
