import React from 'react';
import './Hero.css';
import profile_image from '../../assets/me_circle.png';
import { projects } from '../../data/projects';

const ORDER = ['eventease', 'streamforge', 'resolvex', 'pathovision', 'revlytics'];
const ROLES = [['A1', 'Full-stack'], ['A2', 'Backend / SDE'], ['B', 'Full-stack AI'], ['C', 'ML'], ['D', 'Analytics']];

const Hero = () => {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-head">
        <img src={profile_image} alt="Dev Pratap Singh" className="me" width="150" height="150" />
        <div>
          <h1 id="hero-title">Dev Pratap Singh</h1>
          <p className="hero-role">Backend &amp; full-stack engineer who proves correctness under failure, with applied ML and analytics.</p>
          <p className="hero-sub">B.Tech, IIT (ISM) Dhanbad, graduating May 2027. Five flagship projects, each backed by recorded evidence, with live demos where hosted.</p>
        </div>
      </div>
      <ul className="hero-projects" aria-label="Flagship projects">
        {ORDER.map((id) => {
          const p = projects[id];
          return (
            <li key={id}>
              <a className="hero-card" href={`#project-${id}`}>
                <strong>{p.title}</strong>
                <span>{p.tagline}</span>
                <em>{p.evidence[0]}</em>
              </a>
              {p.live ? <a className="hero-live" href={p.live} target="_blank" rel="noreferrer">Live demo ↗</a>
                : p.walkthrough ? <a className="hero-live muted" href={p.walkthrough} target="_blank" rel="noreferrer">{p.liveShort} ↗</a>
                : <span className="hero-live muted">Demo pending</span>}
            </li>
          );
        })}
      </ul>
      <div className="hero-actions">
        <span className="hero-roles-label">View by role:</span>
        {ROLES.map(([id, label]) => <a key={id} className="hero-chip" href={`#projects-${id}`}>{id} · {label}</a>)}
        <a className="hero-chip strong" href="#resumes">Resumes (PDF)</a>
        <a className="hero-chip" href="#contact">Contact</a>
      </div>
    </section>
  );
};

export default Hero;
