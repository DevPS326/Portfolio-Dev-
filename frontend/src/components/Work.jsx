import { useEffect, useState } from 'react';
import { additionalProjects, lenses, projects, resume } from '../data/site';
import { Scramble } from '../lib/motion';

// #work-A1 (and the older #projects-A1) open the site on a résumé lens.
function lensFromHash() {
  const m = window.location.hash.match(/^#(?:work|projects)-(A1|A2|B|C|D)$/);
  return lenses.find((l) => l.id === m?.[1]) || lenses[0];
}

export default function Work() {
  const [lens, setLens] = useState(lensFromHash);
  useEffect(() => {
    const onHash = () => setLens(lensFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const choose = (l) => {
    setLens(l);
    history.replaceState(null, '', l.id === 'all' ? '#work' : `#work-${l.id}`);
  };

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="section-head work-head" data-reveal>
        <p className="label accent">01 / Selected work</p>
        <h2 id="work-title" className="display">Selected projects. <span className="italic">Built and tested.</span></h2>
        <p className="section-sub">Three flagship projects from my current résumé, with recorded results. Hosted demos run on free tiers; Mine Change Detection runs locally.</p>
      </div>

      <div id="resumes" className="lens" data-reveal>
        <p className="label">Hiring for something specific? Pick a focus</p>
        <div className="lens-tabs" role="tablist" aria-label="Résumé lens">
          {lenses.map((l) => (
            <button key={l.id} type="button" role="tab" aria-selected={lens.id === l.id} className={lens.id === l.id ? 'is-active' : ''} onClick={() => choose(l)}>
              {l.id !== 'all' && <span className="lens-id">{l.id}</span>}{l.label}
            </button>
          ))}
        </div>
        <p className="lens-pitch">
          {lens.pitch ? `${lens.pitch} ` : 'The work, reordered for the role you are hiring for. '}
          {lens.related && <><a href={lens.related.href} className="link">{lens.related.label} ↗</a>{' · '}</>}
          <a href={resume} target="_blank" rel="noreferrer" className="link">Read the one-page résumé (PDF) ↗</a>
        </p>
      </div>

      <div className="projects">
        {lens.order.map((id, i) => <Project key={id} id={id} n={i + 1} />)}
      </div>
      <div className="additional-work" aria-labelledby="additional-title" data-reveal>
        <h3 id="additional-title">Additional verified work</h3>
        <div className="additional-grid">
          {additionalProjects.map((id) => <AdditionalProject key={id} id={id} />)}
        </div>
      </div>
    </section>
  );
}

function Project({ id, n }) {
  const p = projects[id];
  return (
    <article id={`project-${id}`} className="project" aria-labelledby={`t-${id}`} data-reveal>
      <header className="project-top">
        <span className="project-n">{String(n).padStart(2, '0')}</span>
        <p className="label">{p.kind}</p>
      </header>
      <h3 id={`t-${id}`} className="project-title">{p.title}</h3>
      <p className="project-headline">{p.headline}</p>
      <div className="project-grid">
        <a className="project-shot" href={p.live || p.code} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}>
          <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
          <span className="shot-cta">{p.live ? 'Open live ↗' : 'Open repository ↗'}</span>
        </a>
        <div className="project-text">
          <h4 className="label">The problem</h4>
          <p>{p.problem}</p>
          <h4 className="label">What I built</h4>
          <p>{p.built}</p>
          <h4 className="label accent">Verified results</h4>
          <p>{p.proof}</p>
          <ul className="chips" aria-label="Results">{p.stats.map((s) => <li key={s}>{s}</li>)}</ul>
          <p className="stack">{p.stack.join(' · ')}</p>
          <div className="project-links">
            {p.live && <a className="btn btn-solid sm" href={p.live} target="_blank" rel="noreferrer"><Scramble text="Live demo" /> ↗</a>}
            {p.extra && <a className="btn btn-line sm" href={p.extra.href} target="_blank" rel="noreferrer"><Scramble text={p.extra.label} /> ↗</a>}
            {p.code ? <a className="btn btn-line sm" href={p.code} target="_blank" rel="noreferrer"><Scramble text="Code" /> ↗</a>
              : <span className="muted">Private repository · walkthrough on request</span>}
          </div>
          <p className="note">{p.note}</p>
        </div>
      </div>
    </article>
  );
}

function AdditionalProject({ id }) {
  const p = projects[id];
  return (
    <article id={`project-${id}`} className="additional-card">
      <a href={p.live || p.code} target="_blank" rel="noreferrer" className="project-shot" aria-label={`Open ${p.title}`}>
        <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
        <span className="shot-cta">{p.live ? 'Open live ↗' : 'Open repository ↗'}</span>
      </a>
      <p className="label">{p.kind}</p>
      <h4>{p.title}</h4>
      <p>{p.proof}</p>
      <ul className="chips" aria-label="Results">{p.stats.map((s) => <li key={s}>{s}</li>)}</ul>
      <p className="stack">{p.stack.join(' · ')}</p>
      <div className="project-links">
        {p.live && <a className="btn btn-solid sm" href={p.live} target="_blank" rel="noreferrer">Live demo ↗</a>}
        {p.code && <a className="btn btn-line sm" href={p.code} target="_blank" rel="noreferrer">Code ↗</a>}
      </div>
      <p className="note">{p.note}</p>
    </article>
  );
}
