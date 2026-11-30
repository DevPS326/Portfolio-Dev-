import React from 'react';
import './Projects.css';
import { projects, roles } from '../../data/projects';

const ALL = { id: 'all', label: 'All projects', headline: 'Five flagship projects, each backed by recorded evidence',
  summary: 'Every number below links back to a test, a recorded run or a live deployment. Pick a role to reorder the projects for it.',
  order: ['eventease', 'streamforge', 'resolvex', 'pathovision', 'revlytics'] };

function initialRole() {
  const hash = window.location.hash.replace('#projects-', '');
  return [ALL, ...roles].find((r) => r.id === hash) || ALL;
}

const Card = ({ id, p, rank }) => (
  <article className="project-card" id={`project-${id}`} aria-labelledby={`title-${id}`}>
    <figure className="project-shot">
      <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" width="1100" height="660" />
      <figcaption>{p.imageNote}</figcaption>
    </figure>
    <div className="project-body">
      <p className="project-rank">#{rank}</p>
      <h3 id={`title-${id}`}>{p.title}</h3>
      <p className="project-tagline">{p.tagline}</p>
      <p>{p.problem}</p>
      <ul className="chips" aria-label="Technical stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      <details>
        <summary>Architecture and the hard problem</summary>
        <p><strong>Architecture.</strong> {p.architecture}</p>
        <p><strong>Hard problem solved.</strong> {p.hard}</p>
      </details>
      <h4>Measured evidence</h4>
      <ul className="evidence">{p.evidence.map((e) => <li key={e}>{e}</li>)}</ul>
      <details>
        <summary>Resume bullets</summary>
        <ul className="bullets">{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
      </details>
      <div className="project-links">
        {p.live ? <a className="btn primary" href={p.live} target="_blank" rel="noreferrer">Live demo</a>
          : p.walkthrough ? <a className="btn primary" href={p.walkthrough} target="_blank" rel="noreferrer">Recorded walkthrough</a>
          : <span className="btn disabled" aria-disabled="true">Live demo pending</span>}
        {p.live && p.walkthrough && <a className="btn" href={p.walkthrough} target="_blank" rel="noreferrer">Recorded walkthrough</a>}
        {p.code ? <a className="btn" href={p.code} target="_blank" rel="noreferrer">Source on GitHub</a> : <span className="btn disabled" aria-disabled="true">{p.codeNote}</span>}
      </div>
      <p className="project-note">{p.live ? p.liveNote : p.liveNote}</p>
    </div>
  </article>
);

const Projects = () => {
  const [role, setRole] = React.useState(initialRole);
  React.useEffect(() => {
    const onHash = () => setRole(initialRole());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const choose = (r) => {
    setRole(r);
    window.history.replaceState(null, '', r.id === 'all' ? '#projects' : `#projects-${r.id}`);
  };
  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Flagship projects</h2>
      <div className="role-tabs" role="tablist" aria-label="Choose a role">
        {[ALL, ...roles].map((r) => (
          <button key={r.id} role="tab" aria-selected={role.id === r.id} onClick={() => choose(r)}>{r.label}</button>
        ))}
      </div>
      <div className="role-intro" aria-live="polite">
        <p className="role-headline">{role.headline}</p>
        <p>{role.summary}</p>
        {role.extra && <p className="role-extra">{role.extra}</p>}
        {role.resume && <p className="role-extra"><a className="btn" href={role.resume} target="_blank" rel="noreferrer">Resume for this role (PDF)</a></p>}
      </div>
      <div className="project-list">
        {role.order.map((id, i) => <Card key={id} id={id} p={projects[id]} rank={i + 1} />)}
      </div>
      <div id="resumes" className="resumes" aria-labelledby="resumes-title">
        <h3 id="resumes-title">Resumes by role (one page, PDF)</h3>
        <ul>
          {roles.map((r) => <li key={r.id}><a href={r.resume} target="_blank" rel="noreferrer">{r.label}</a></li>)}
        </ul>
      </div>
      <p className="projects-foot">Metrics come from single local runs unless marked hosted. None of them describe production traffic or real users. Release verification work in November 2026 was AI-assisted (Claude Code, Codex) under my direction, and each project README says so.</p>
    </section>
  );
};

export default Projects;
