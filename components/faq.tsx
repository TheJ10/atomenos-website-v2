'use client';

import { useState } from 'react';

const ITEMS = [
  { q: 'What kinds of ventures do you take on?', a: 'Anything where we can find a real, overlooked point of friction — we\u2019re industry agnostic on purpose.' },
  { q: 'Do you work with existing companies, or only new ventures?', a: 'Both. Some engagements start inside an existing team; others begin as a venture we build ourselves.' },
  { q: 'How long does a first conversation take?', a: 'Usually thirty minutes. We\u2019d rather talk plainly early than send a long proposal cold.' },
  { q: 'Where are you based?', a: 'India, working globally. Most early work happens over a call, wherever you are.' }
];

export function ContactForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" type="text" placeholder="Jane Doe" />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" placeholder="jane@company.com" />
      </div>
      <div className="field">
        <label htmlFor="company">Company (optional)</label>
        <input id="company" type="text" placeholder="Company name" />
      </div>
      <div className="field">
        <label htmlFor="message">What&apos;s overlooked?</label>
        <textarea id="message" rows={4} placeholder="Tell us briefly what you're working on…" />
      </div>
      <button type="submit" className="submit-btn">Send message <Arrow /></button>
    </form>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 10h13M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {ITEMS.map((item, i) => (
        <div key={item.q} className="faq-item" data-open={open === i}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            {item.q}
            <span>+</span>
          </button>
          <p>{item.a}</p>
        </div>
      ))}
    </div>
  );
}
