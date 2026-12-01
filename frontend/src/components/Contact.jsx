import { useState } from 'react';
import { person } from '../data/site';
import { Scramble } from '../lib/motion';

// Messages go through Web3Forms (the access key is a public, send-only form key).
const FORM_KEY = '71a215e4-023f-4bf5-b9bc-02efaa0b4496';

export default function Contact() {
  const [state, setState] = useState({ status: 'idle', message: '' });

  const onSubmit = async (event) => {
    event.preventDefault();
    setState({ status: 'sending', message: 'Sending…' });
    const data = new FormData(event.currentTarget);
    data.append('access_key', FORM_KEY);
    data.append('subject', 'Portfolio message for Dev Pratap Singh');
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const body = await res.json();
      if (body.success) {
        event.currentTarget?.reset();
        setState({ status: 'sent', message: 'Thank you. Your message is in my inbox, and I reply to every one.' });
      } else {
        setState({ status: 'error', message: body.message || 'That did not send. Please email me directly.' });
      }
    } catch {
      setState({ status: 'error', message: 'Network error. Please email me directly.' });
    }
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact-grid">
        <div data-reveal>
          <p className="label accent">06 / Let’s talk</p>
          <h2 id="contact-title" className="display contact-title">Something worth building? <span className="italic">Say hello.</span></h2>
          <p className="section-sub">Roles, collaborations, or a system you want someone to try to break. I read everything.</p>
          <a className="contact-email" href={`mailto:${person.email}`}><Scramble text={person.email} /></a>
          <ul className="contact-links">
            {person.links.map((l) => (
              <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer"><Scramble text={l.label} /> ↗</a></li>
            ))}
          </ul>
        </div>
        <form className="contact-form" onSubmit={onSubmit} data-reveal>
          <label htmlFor="c-name">Your name</label>
          <input id="c-name" name="name" autoComplete="name" required />
          <label htmlFor="c-email">Your email</label>
          <input id="c-email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="c-message">What’s on your mind?</label>
          <textarea id="c-message" name="message" rows="5" required />
          <button className="btn btn-solid" type="submit" disabled={state.status === 'sending'}>
            {state.status === 'sending' ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span>
          </button>
          {state.message && <p className={`form-result ${state.status}`} role="status">{state.message}</p>}
        </form>
      </div>
    </section>
  );
}
