import { experience } from '../data/site';

export default function Experience() {
  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <div className="section-head" data-reveal>
        <p className="label accent">Professional & independent work</p>
        <h2 id="experience-title" className="display">Experience</h2>
      </div>
      <div className="experience-list">
        {experience.map((e) => (
          <article key={e.id} id={`experience-${e.id}`} className="experience-card" data-reveal>
            <div className="experience-heading">
              <p className="label accent">{e.period}</p>
              <h3>{e.organization}</h3>
              <p className="experience-role">{e.role}</p>
              <p className="muted">{e.qualifier}</p>
            </div>
            <div className="experience-content">
              {e.image && <a href={e.links[0].href} target="_blank" rel="noreferrer" className="project-shot experience-shot" aria-label={`Open ${e.organization} product`}><img src={e.image} alt={`${e.organization} screenshot`} loading="lazy" /><span className="shot-cta">Open live ↗</span></a>}
              <p>{e.summary}</p>
              <ul>{e.details.map((d) => <li key={d}>{d}</li>)}</ul>
              {e.proof && <p className="experience-proof">{e.proof}</p>}
              <p className="stack">{e.stack.join(' · ')}</p>
              <div className="project-links">
                {e.links.map((l, i) => <a className={`btn sm ${i === 0 ? 'btn-solid' : 'btn-line'}`} key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
