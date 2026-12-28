import { useState } from 'react';
import { about, disciplines, journey, method, projects, proof, technicalSkills } from '../data/site';

export function Proof() {
  return (
    <section id="proof" className="proof" aria-label="Results in numbers">
      <p className="label proof-intro" data-reveal>Measured, not promised · every number comes from a recorded run</p>
      <dl className="proof-grid">
        {proof.map((p) => (
          <div key={p.label} className="proof-item" data-reveal>
            <dt className="proof-value">{p.value}<span>{p.suffix}</span></dt>
            <dd>{p.label}<em>{p.source}</em></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="section-head" data-reveal>
        <p className="label accent">03 / The person behind the work</p>
      </div>
      <div className="about-grid">
        <h2 id="about-title" className="display" data-reveal>
          {about.headline.map((line, i) => <span key={line} className={i === 2 ? 'italic' : ''}>{line}</span>)}
        </h2>
        <div className="about-body" data-reveal>
          {about.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          <dl className="facts">
            {about.facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </div>
      <Disciplines />
      <div className="skills-summary" data-reveal>
        <h3>Technical skills</h3>
        <dl className="facts">
          {technicalSkills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

function Disciplines() {
  const [active, setActive] = useState(disciplines[0].id);
  const d = disciplines.find((x) => x.id === active);
  return (
    <div className="disciplines" data-reveal>
      <p className="label">Three disciplines · one habit</p>
      <div className="disc-tabs" role="tablist" aria-label="Disciplines">
        {disciplines.map((x, i) => (
          <button key={x.id} type="button" role="tab" aria-selected={x.id === active} aria-controls="disc-panel" id={`disc-${x.id}`}
            className={x.id === active ? 'is-active' : ''} onClick={() => setActive(x.id)} onMouseEnter={() => setActive(x.id)}>
            <span className="disc-n">0{i + 1}</span>{x.label}<span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <div id="disc-panel" role="tabpanel" aria-labelledby={`disc-${d.id}`} className="disc-panel">
        <p>{d.line}</p>
        <p className="disc-links">
          {d.projects.map((id) => <a key={id} href={`#project-${id}`}>{projects[id].title} ↗</a>)}
          {d.experience && <a href={`#experience-${d.experience}`}>ResolveX experience ↗</a>}
          {d.id === 'data' && <a href="#experience-adani">Adani internship ↓</a>}
        </p>
      </div>
    </div>
  );
}

export function Method() {
  return (
    <section id="method" className="section method" aria-labelledby="method-title">
      <div className="section-head" data-reveal>
        <p className="label accent">04 / How I work</p>
        <h2 id="method-title" className="display">Three habits. <span className="italic">No exceptions.</span></h2>
      </div>
      <ol className="method-list">
        {method.map((m, i) => (
          <li key={m.title} data-reveal>
            <span className="method-n">0{i + 1}</span>
            <h3>{m.title}</h3>
            <p>{m.body}</p>
            <p className="label">Seen in · {m.seen.join(' · ')}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Journey() {
  return (
    <section id="journey" className="section journey" aria-labelledby="journey-title">
      <div className="section-head" data-reveal>
        <p className="label accent">05 / So far</p>
        <h2 id="journey-title" className="display">Started with curiosity. <span className="italic">Kept asking what breaks.</span></h2>
      </div>
      <ol className="timeline">
        {journey.map((j) => (
          <li key={j.when + j.title} data-reveal>
            <p className="label tl-when">{j.when}</p>
            <div>
              <h3>{j.title}</h3>
              <p>{j.body}</p>
              {j.links && <p className="timeline-links">{j.links.map((l) => <a key={l.label} href={l.href} className="link" target="_blank" rel="noreferrer">{l.label} ↗</a>)}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
