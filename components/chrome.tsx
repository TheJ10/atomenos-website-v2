'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

const LINKS = [
  { href: '/#about', label: 'About', n: '01' },
  { href: '/services', label: 'Services', n: '02' },
  { href: '/case-studies', label: 'Case Studies', n: '03' },
  { href: '/journal', label: 'Journal', n: '04' },
  { href: '/resources', label: 'Resources', n: '05' },
  { href: '/contact', label: 'Contact', n: '06' }
];

export function Chrome({ index = '01', showLoader = false }: { index?: string; showLoader?: boolean }) {
  const [ready, setReady] = useState(!showLoader);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    if (!showLoader) return;
    const timer = window.setTimeout(() => setReady(true), 900);
    return () => clearTimeout(timer);
  }, [showLoader]);

  useEffect(() => {
    document.body.style.overflow = ready ? '' : 'hidden';
  }, [ready]);

  return (
    <>
      {showLoader && (
        <div className={`loader ${ready ? 'loader--done' : ''}`} aria-hidden="true">
          <div className="loader__mark">A</div>
          <span>Preparing an enduring view</span>
          <i />
        </div>
      )}
      <div className="progress" aria-hidden="true" />
      <header className="topbar">
        <a className="wordmark" href="/">
          <span className="signal" /> ATOMENOS
        </a>
        <span>EST. 2026 · INDIA / GLOBAL</span>
        <span>{index} / 07</span>
      </header>
      <nav className={`nav ${menu ? 'nav--open' : ''}`} aria-label="Primary navigation">
        <button className="nav__pill" onClick={() => setMenu(!menu)} aria-expanded={menu}>
          <Image src="/logo.jpeg" alt="" width={28} height={28} />
          <span>MENU</span>
          <b>{menu ? '×' : '+'}</b>
        </button>
        <div className="nav__sheet">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenu(false)}>
              {l.label} <em>{l.n}</em>
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div className="wordmark">
        <span className="signal" /> ATOMENOS
      </div>
      <p>© 2026 ATOMENOS. BUILT FOR THE LONG VIEW.</p>
      <a href="#top">BACK TO TOP ↑</a>
    </footer>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 10h13M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
