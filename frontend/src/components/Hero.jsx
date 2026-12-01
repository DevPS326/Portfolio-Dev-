import { useEffect, useRef } from 'react';
import portraitWebp from '../assets/portrait.webp';
import portraitJpg from '../assets/portrait.jpg';
import { person } from '../data/site';
import { Scramble } from '../lib/motion';
import { useMotion } from '../lib/motionContext';

const Letters = ({ text, delay = 0 }) => (
  <span className="letters" aria-hidden="true">
    {text.split('').map((ch, i) => (
      <span key={i} style={{ animationDelay: `${delay + i * 38}ms` }}>{ch === ' ' ? ' ' : ch}</span>
    ))}
  </span>
);

export default function Hero() {
  const { on, toggle } = useMotion();
  const photo = useRef(null);
  useEffect(() => {
    if (!on) {
      if (photo.current) photo.current.style.transform = '';
      return undefined;
    }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        if (photo.current) photo.current.style.transform = `translate3d(-50%, ${y * 0.18}px, 0) scale(${1 + y * 0.00012})`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); };
  }, [on]);

  return (
    <section id="top" className="hero" aria-labelledby="hero-name">
      <p className="corner corner-l"><span className="dot" /> <Scramble text={person.tagLeft} onMount /></p>
      <p className="corner corner-r"><Scramble text={person.tagRight} onMount /></p>

      <div className="hero-rail" aria-label="Focus">
        <p className="label accent">00 / Focus</p>
        <span className="plus" aria-hidden="true">+</span>
        <ul>{person.rail.map((r) => <li key={r}>{r}</li>)}</ul>
      </div>

      <picture className="hero-photo" ref={photo}>
        <source srcSet={portraitWebp} type="image/webp" />
        <img src={portraitJpg} alt="Portrait of Dev Pratap Singh" width="860" height="1054" fetchPriority="high" />
      </picture>

      <div className="hero-copy">
        <p className="label hero-kicker"><Scramble text="Backend · Full-stack · Applied ML" onMount /></p>
        <h1 id="hero-name" className="hero-name">
          <span className="sr-only">{person.first} {person.last}</span>
          <Letters text={person.first} /> <em><Letters text={person.last} delay={420} /></em>
        </h1>
        <p className="hero-lede">{person.lede}</p>
        <div className="hero-actions">
          <a className="btn btn-solid" href="#work"><Scramble text="See the work" /> <span aria-hidden="true">↓</span></a>
          <a className="btn btn-line" href="#contact"><Scramble text="Start a conversation" /> <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div className="hero-foot">
        <a href="#proof" className="label">Scroll to discover <span aria-hidden="true">↓</span></a>
        <button type="button" className="motion-toggle" onClick={toggle} aria-pressed={on}>
          <span className="motion-bars" aria-hidden="true"><i /><i /></span> Motion {on ? 'on' : 'off'}
        </button>
      </div>
    </section>
  );
}
