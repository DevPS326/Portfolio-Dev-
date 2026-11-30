import React from 'react';
import { ArrowUpRight, ArrowRight, Github, Linkedin, Mail, FileText, Check, MoveDownRight } from 'lucide-react';
import eventeaseImage from './assets/projects/eventease.jpg';
import streamforgeImage from './assets/projects/streamforge.jpg';
import resolvexImage from './assets/projects/resolvex.jpg';
import pathovisionImage from './assets/projects/pathovision.jpg';
import revlyticsImage from './assets/projects/revlytics.jpg';

const RESUME_URL = 'https://drive.google.com/file/d/19hegfoK0lakNKQjI0Vyy1QsegEZK9Pl3/view';

const work = [
  {
    id: 'eventease',
    number: '01',
    category: 'TRANSACTIONS / FULL-STACK / AI',
    title: 'EventEase',
    headline: 'A seat is either yours or it isn’t.',
    description: 'Institute ticketing with student-only access, timed guest passes, AI-guided discovery, gate check-ins and a live crowd board. The hard part sits below the UI: limited inventory and payment recovery that stay correct under failure.',
    image: eventeaseImage,
    alt: 'EventEase institute event discovery and ticketing interface',
    stat: '0',
    statUnit: 'oversells',
    statContext: '300 concurrent attempts for 100 seats · controlled local test',
    tech: ['React', 'Node.js', 'MongoDB', 'Transactions'],
    live: 'https://devps326-eventease.vercel.app',
    second: 'https://devps326-eventease.vercel.app/tour',
    secondLabel: 'Walkthrough',
    note: 'Mock payments in the hosted demo. New institute release passed a live UI smoke test; full hosted checkout regression is pending.',
  },
  {
    id: 'streamforge',
    number: '02',
    category: 'BACKEND / DISTRIBUTED WORKFLOWS',
    title: 'StreamForge',
    headline: 'Uploads that pick up where they left off.',
    description: 'Resumable multipart video uploads, queue-backed FFmpeg workers and private HLS playback. Lease fencing and attempt-scoped outputs help a failed worker recover without publishing the same video twice.',
    image: streamforgeImage,
    alt: 'StreamForge video processing dashboard',
    stat: '1 GiB',
    statUnit: 'resumed',
    statContext: '32 verified parts reused · 256 MiB not retransmitted in local test',
    tech: ['TypeScript', 'NestJS', 'PostgreSQL', 'FFmpeg'],
    live: 'https://stream-forge-flame.vercel.app/demo',
    second: 'https://github.com/DevPS326/StreamForge/tree/portfolio/streamforge-release',
    secondLabel: 'Source',
    note: 'The hosted demo has deliberately limited upload capacity and a recording of the actual processing flow.',
  },
  {
    id: 'resolvex',
    number: '03',
    category: 'FULL-STACK AI / RECOMMENDATION',
    title: 'ResolveX',
    headline: 'Recommendations that explain themselves.',
    description: 'A Codeforces practice coach built on checkpointed history sync, topic diagnostics and evidence-linked recommendations. I evaluated LLM output against a deterministic planner—and kept the more trustworthy path.',
    image: resolvexImage,
    alt: 'ResolveX Codeforces analytics and explainable recommendation interface',
    stat: '50/50',
    statUnit: 'valid plans',
    statContext: '0 unsupported claims in the frozen synthetic evaluation',
    tech: ['React', 'Node.js', 'MongoDB', 'LLM evaluation'],
    live: 'https://resolvex-eight.vercel.app',
    second: null,
    secondLabel: null,
    note: 'One-click guest demo available. Its free API may need a short wake-up.',
  },
  {
    id: 'pathovision',
    number: '04',
    category: 'APPLIED ML / COMPUTER VISION',
    title: 'PathoVision',
    headline: 'A model is only as good as its evaluation.',
    description: 'A nuclei-segmentation pipeline with patient-grouped data, a U-Net, watershed post-processing and live ONNX inference. Measured against a classical baseline on an untouched test set, including documented failure cases.',
    image: pathovisionImage,
    alt: 'PathoVision live nuclei segmentation and model comparison',
    stat: '0.818',
    statUnit: 'Dice',
    statContext: 'vs 0.775 classical baseline · 14 held-out images',
    tech: ['PyTorch', 'U-Net', 'ONNX', 'Python'],
    live: 'https://pathovision-lac.vercel.app',
    second: null,
    secondLabel: null,
    note: 'Research demo only. Not for medical diagnosis.',
  },
  {
    id: 'revlytics',
    number: '05',
    category: 'DATA ENGINEERING / ANALYTICS',
    title: 'Revlytics',
    headline: 'Numbers that survive cross-examination.',
    description: 'Marketplace analytics across pandas, SQL and Power BI. Built on explicit data grain, lineage and independent KPI reconciliation instead of charts whose numbers nobody can trace.',
    image: revlyticsImage,
    alt: 'Revlytics marketplace analytics dashboard with charts and KPI filters',
    stat: '38/38',
    statUnit: 'KPIs matched',
    statContext: 'across pandas, PostgreSQL and DAX implementations',
    tech: ['Python', 'SQL', 'PostgreSQL', 'Power BI'],
    live: 'https://revlytics-one.vercel.app',
    second: 'https://github.com/DevPS326/Revlytics/tree/portfolio/revlytics-release',
    secondLabel: 'Source',
    note: 'Interactive web edition with validated aggregates and filters.',
  },
];

const proof = [
  { figure: '300 → 100', label: 'Concurrent buyers → seats', sub: 'Zero oversells in local contention tests' },
  { figure: '1 GiB', label: 'Interrupted upload resumed', sub: 'Reused verified parts; byte-for-byte integrity' },
  { figure: '50 / 50', label: 'Valid recommendation plans', sub: 'Frozen synthetic evaluation, no unsupported reasons' },
  { figure: '0.818', label: 'Held-out Dice score', sub: '14 tissue images, patient-separated evaluation' },
];

function TextLink({ href, children, variant = 'standard', download = false }) {
  return <a className={'action-link ' + variant} href={href} target="_blank" rel="noopener noreferrer" download={download || undefined}>{children}<ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" /></a>;
}

function SectionLabel({ index, children, dark = false }) {
  return <p className={'section-index' + (dark ? ' on-dark' : '')}><span>{index}</span><span>{children}</span></p>;
}

function ProjectCard({ item, featured = false }) {
  return (
    <article className={'work-card' + (featured ? ' featured' : '')} id={'project-' + item.id}>
      <div className="work-copy">
        <div className="work-overline"><span>{item.number} / {item.category}</span><span className="availability"><span className="availability-dot" /> LIVE PRODUCT</span></div>
        <h3>{item.title}<span className="title-period">.</span></h3>
        <p className="work-headline">{item.headline}</p>
        <p className="work-description">{item.description}</p>
        <div className="work-metric">
          <strong>{item.stat}</strong>
          <span className="work-metric-text"><b>{item.statUnit}</b><small>{item.statContext}</small></span>
        </div>
        <div className="work-tags">{item.tech.map(t => <span key={t}>{t}</span>)}</div>
        <div className="work-actions">
          <TextLink href={item.live} variant="primary">Explore live</TextLink>
          {item.second && <TextLink href={item.second}>{item.secondLabel}</TextLink>}
        </div>
        <p className="work-note">{item.note}</p>
      </div>
      <a className="work-visual" href={item.live} target="_blank" rel="noopener noreferrer" aria-label={'Open ' + item.title + ' live demo'}>
        <div className="visual-top"><span>SELECTED WORK / {item.number}</span><ArrowUpRight size={17}/></div>
        <img src={item.image} alt={item.alt} loading="lazy" />
        <div className="visual-bottom"><span>{item.title.toUpperCase()} / LIVE</span><span>↗</span></div>
      </a>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="identity" href="#top" aria-label="Dev Pratap Singh, back to top"><span className="identity-symbol">DP<span className="identity-pixel">.</span></span><span className="identity-name">DEV PRATAP SINGH<br /><small>ENGINEER / BUILDER</small></span></a>
        <nav className={'primary-nav' + (menuOpen ? ' open' : '')} aria-label="Main navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#approach" onClick={() => setMenuOpen(false)}>Approach</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="header-resume"><FileText size={15}/> Resume <ArrowUpRight size={16}/></a>
        <button className="mobile-menu" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'} <span>{menuOpen ? '×' : '+'}</span></button>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-intro"><span className="status-indicator"><span/> BUILDING AT THE INTERSECTION OF BACKEND, AI & ML</span><span className="hero-location">IIT (ISM) DHANBAD · CLASS OF 2027</span></div>
          <div className="hero-main">
            <div className="hero-copy">
              <h1>Software that<br/><em>holds up</em> when<br/>things break<span className="hero-fullstop">.</span></h1>
              <p className="hero-deck">I'm Dev — a software engineer focused on dependable backends, thoughtful AI products, and ML that can be measured. I build the product, then test the assumptions that could break it.</p>
              <div className="hero-cta"><a className="button button-light" href="#work">See selected work <ArrowRight size={18}/></a><a className="text-cta" href={RESUME_URL} target="_blank" rel="noopener noreferrer">View resume <ArrowUpRight size={16}/></a></div>
            </div>
            <div className="hero-aside" aria-label="Engineering focus">
              <div className="aside-top"><span>WORKING PRINCIPLE</span><span>01—04</span></div>
              <div className="flow-diagram">
                <div className="flow-node"><span>01</span><b>Build the system</b><small>Products people can use</small></div>
                <div className="flow-connector"><i/><i/><i/></div>
                <div className="flow-node"><span>02</span><b>Break the happy path</b><small>Crashes, contention, bad outputs</small></div>
                <div className="flow-connector"><i/><i/><i/></div>
                <div className="flow-node active"><span>03</span><b>Measure what survived</b><small>Tests, baselines, recovery</small></div>
              </div>
              <div className="aside-bottom"><span className="small-live-dot"/> NOT JUST A PRETTY DEMO <MoveDownRight size={18}/></div>
            </div>
          </div>
          <div className="hero-bottom"><span>SELECTED EVIDENCE / NOT PRODUCTION TRAFFIC</span><a href="#proof">Scroll to the numbers <span>↓</span></a></div>
        </section>

        <section className="proof-section" id="proof">
          <div className="proof-heading"><span>PROOF, NOT PROMISES</span><span>Four signals from the work ↓</span></div>
          <div className="proof-grid">{proof.map((m, i) => <div className="proof-cell" key={m.figure}><span className="proof-number">0{i+1}</span><strong>{m.figure}</strong><p>{m.label}</p><small>{m.sub}</small></div>)}</div>
        </section>

        <section className="work-section" id="work">
          <div className="section-heading"><SectionLabel index="01">SELECTED WORK</SectionLabel><div><h2>Built, tested,<br/><em>put in the world.</em></h2><p>Five products. Different disciplines. The same obsession with whether the system actually works.</p></div></div>
          <div className="project-stack">{work.map((p, i) => <ProjectCard key={p.id} item={p} featured={i < 2}/>)}</div>
          <p className="evidence-note"><span>↳</span> Evidence is tied to the stated test or dataset. Local experiments are not presented as real-world production load. Demo payment flows are simulated.</p>
        </section>

        <section className="approach-section" id="approach">
          <SectionLabel index="02" dark>HOW I WORK</SectionLabel>
          <div className="approach-head"><h2>I don't stop<br/>at <em>“it works”.</em></h2><p>Good engineering becomes visible when a system is under pressure, an evaluation is challenged, or the simple solution wins.</p></div>
          <div className="principles">
            <div><span>01 / SYSTEMS</span><h3>Design for the second attempt.</h3><p>Idempotency, durable jobs, inventory boundaries and recovery after interruption—not just an ideal first request.</p></div>
            <div><span>02 / AI</span><h3>Answers need evidence.</h3><p>Measure recommendations against deterministic baselines. Ground model outputs, validate claims and keep a fallback that is useful.</p></div>
            <div><span>03 / ML & DATA</span><h3>Make the result reproducible.</h3><p>Patient-level splits, held-out evaluation, error analysis and KPI reconciliation matter more than an attractive number.</p></div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-heading"><SectionLabel index="03">BEYOND THE PRODUCTS</SectionLabel><div><h2>Depth over<br/><em>decoration.</em></h2><p>The background behind the projects—industry work, scientific research and open source.</p></div></div>
          <div className="about-grid">
            <article className="about-feature"><div className="about-type">INDUSTRY / 2026</div><h3>Adani Natural Resources</h3><p className="about-role">Data & Systems Intern · Parsa, Chhattisgarh</p><p>Turned operational Excel records into a 34-parameter Python benchmarking dataset, built risk-weighted deviation scoring, and presented findings to leadership. Received a pre-placement offer.</p><div className="about-mini"><b>34</b><span>measured parameters<br/>in the pipeline</span></div></article>
            <div className="about-side">
              <article><span>RESEARCH / 2026</span><h3>PM sensor calibration</h3><p>Aligned low-cost readings with gravimetric references: 73 PM₂.₅ and 25 PM₁₀ paired windows. Compared nine models using forward validation and a chronological holdout—and reported when simpler won.</p></article>
              <article><span>OPEN SOURCE / 2026</span><h3>ML4SCI / GENIE</h3><p>Authored PRs #26 and #27 for per-jet grouping and degenerate graph Laplacian handling in scientific ML preprocessing. Contributions are identified as PRs, not claimed as merged.</p><a href="https://github.com/DevPS326" target="_blank" rel="noopener noreferrer">Explore GitHub <ArrowUpRight size={15}/></a></article>
            </div>
          </div>
          <div className="skills-line"><span>TOOLS I BUILD WITH</span><p>TypeScript / JavaScript <i/> Python <i/> C++ <i/> SQL <i/> React / Next.js <i/> Node.js / NestJS <i/> PostgreSQL / MongoDB <i/> Queues / Docker <i/> PyTorch / ONNX <i/> Playwright</p></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-wrap"><SectionLabel index="04" dark>LET'S CONNECT</SectionLabel><span className="contact-kicker">ENGINEERING · APPLIED AI · ML</span><h2>Have a hard<br/><em>problem?</em></h2><p>I'm interested in teams building meaningful products—and in making their hardest paths reliable.</p><div className="contact-actions"><a className="button button-light" href="mailto:23je0300@iitism.ac.in">Get in touch <ArrowUpRight size={18}/></a><a className="contact-social" href={RESUME_URL} target="_blank" rel="noopener noreferrer"><FileText size={17}/> One-page resume <ArrowUpRight size={16}/></a></div><div className="socials"><a href="https://github.com/DevPS326" target="_blank" rel="noopener noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/in/devpratapsingh300" target="_blank" rel="noopener noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={14}/></a><a href="mailto:23je0300@iitism.ac.in"><Mail size={18}/> Email <ArrowUpRight size={14}/></a></div></div>
        </section>
      </main>
      <footer className="site-footer"><span>© 2026 DEV PRATAP SINGH</span><span>IIT (ISM) DHANBAD · B.TECH 2027</span><a href="#top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;
