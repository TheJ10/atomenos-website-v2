import type { Metadata } from 'next';
import { Chrome, SiteFooter } from '../../components/chrome';
import { PageHeader } from '../../components/page-header';

export const metadata: Metadata = {
  title: 'Resources — Atomenos',
  description: 'Guides, downloads, and notes from the way we work.'
};

const RESOURCES = [
  { type: 'GUIDE', title: 'How we run a first conversation.', note: 'PDF · 6 pages' },
  { type: 'TEMPLATE', title: 'The one-page venture brief.', note: 'DOCX · Editable' },
  { type: 'GUIDE', title: 'Reading a system before touching it.', note: 'PDF · 9 pages' },
  { type: 'CHANGELOG', title: 'What changed on the Atomenos site.', note: 'Updated monthly' },
  { type: 'TEMPLATE', title: 'Timeline for a three-week first build.', note: 'Sheet · Editable' },
  { type: 'GUIDE', title: 'Questions we ask before saying yes.', note: 'PDF · 4 pages' }
];

export default function ResourcesPage() {
  return (
    <>
      <Chrome index="06" />
      <main>
        <PageHeader
          eyebrow="05 — RESOURCES"
          title={<>THINGS WE&rsquo;VE<br /><em>WRITTEN DOWN.</em></>}
          sub="Guides and templates from the way we actually work — shared as-is, not polished into marketing."
        />

        <section className="journal section">
          <div className="section-tag"><i /> DOWNLOADS &amp; GUIDES</div>
          <div className="journal__grid">
            {RESOURCES.map((r) => (
              <article key={r.title}>
                <span className="chip">{r.type}</span>
                <h3>{r.title}</h3>
                <p>{r.note}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
