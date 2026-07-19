import type { Metadata } from 'next';
import { Chrome, SiteFooter, Arrow } from '../../components/chrome';
import { PageHeader } from '../../components/page-header';

export const metadata: Metadata = {
  title: 'Journal — Atomenos',
  description: 'Notes from the work.'
};

const POSTS = [
  { date: '01.06.26', title: 'On paying attention before making a move.', cat: 'Perspective', read: '4 min read' },
  { date: '14.05.26', title: 'What patient companies have in common.', cat: 'Field notes', read: '6 min read' },
  { date: '22.03.26', title: 'A case for a little more friction.', cat: 'Perspective', read: '3 min read' },
  { date: '02.03.26', title: 'Why we stay industry agnostic on purpose.', cat: 'Strategy', read: '5 min read' },
  { date: '18.02.26', title: 'The unglamorous work of observation.', cat: 'Field notes', read: '4 min read' },
  { date: '30.01.26', title: 'Building for staying power, not speed.', cat: 'Perspective', read: '7 min read' }
];

export default function JournalPage() {
  return (
    <>
      <Chrome index="04" />
      <main>
        <PageHeader
          eyebrow="04 — JOURNAL"
          title={<>NOTES FROM<br />THE <em>WORK.</em></>}
          sub="Field notes and perspective from inside the ventures — written as we go, not after the fact."
        />

        <section className="venture section">
          <div className="section-tag"><i /> FEATURED</div>
          <div className="venture__card">
            <div className="venture__image">
              <span>FEATURED ENTRY</span>
              <div className="venture__object"><i /><i /><i /></div>
            </div>
            <div className="venture__copy">
              <p>01.06.26 · PERSPECTIVE · 4 MIN READ</p>
              <h2>ON PAYING<br />ATTENTION BEFORE<br /><em>MAKING A MOVE.</em></h2>
              <a href="#">Read the entry <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="journal section">
          <div className="section-tag"><i /> ALL ENTRIES</div>
          <div className="journal-filters">
            <button className="cap-tab" data-active="true">All</button>
            <button className="cap-tab" data-active="false">Perspective</button>
            <button className="cap-tab" data-active="false">Field notes</button>
            <button className="cap-tab" data-active="false">Strategy</button>
          </div>
          <div className="search-field">
            <input type="text" placeholder="Search the journal…" />
          </div>
          <div className="journal__grid">
            {POSTS.map((p) => (
              <article key={p.title}>
                <span>{p.date}</span>
                <h3>{p.title}</h3>
                <p>{p.cat} · {p.read}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
