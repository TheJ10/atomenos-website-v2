import type { Metadata } from 'next';
import { Chrome, SiteFooter, Arrow } from '../../components/chrome';
import { PageHeader } from '../../components/page-header';

export const metadata: Metadata = {
  title: 'Case Studies — Atomenos',
  description: 'Ventures made to matter.'
};

export default function CaseStudiesPage() {
  return (
    <>
      <Chrome index="05" />
      <main>
        <PageHeader
          eyebrow="03 — CASE STUDIES"
          title={<>MAKING THE<br />EVERYDAY FEEL<br /><em>CONSIDERED.</em></>}
          sub="A close look at how one venture moved from an overlooked friction point to a working system."
        />

        <section className="venture section">
          <div className="section-tag"><i /> FIRST VENTURE / 2026</div>
          <div className="venture__card">
            <div className="venture__image">
              <span>IN DEVELOPMENT</span>
              <div className="venture__object"><i /><i /><i /></div>
            </div>
            <div className="venture__copy">
              <p>TECHNOLOGY</p>
              <h2>THE PROBLEM<br />NOBODY HAD<br /><em>NAMED YET.</em></h2>
              <a href="#detail">Read the case study <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="philosophy section" id="detail">
          <div className="section-tag"><i /> THE PROBLEM</div>
          <h2>A GOOD SYSTEM,<br /><em>HIDDEN BADLY.</em></h2>
          <div className="philosophy__statement">
            <p>The team we studied had the right process — it was just scattered across five tools and three people's memory.</p>
            <span>— From the research notes</span>
          </div>
        </section>

        <section className="philosophy section">
          <div className="section-tag"><i /> THE SOLUTION &amp; RESULTS</div>
          <h2>ONE SYSTEM,<br /><em>PLAINLY MADE.</em></h2>
          <div className="principles">
            <article className="case-stat"><b>1</b><p>Single system replacing five disconnected tools.</p></article>
            <article className="case-stat"><b>68%</b><p>Reduction in time spent reconciling records by hand.</p></article>
            <article className="case-stat"><b>3 wks</b><p>From first conversation to a working first version.</p></article>
          </div>
        </section>

        <section className="thinking section">
          <div className="section-tag"><i /> GALLERY</div>
          <h2 style={{ fontSize: 'clamp(30px,4vw,54px)' }}>SELECTED<br /><em>VIEWS.</em></h2>
          <div className="case-gallery">
            <i /><i /><i />
          </div>
        </section>

        <section className="venture section">
          <div className="section-tag"><i /> START YOUR OWN</div>
          <div className="venture__card">
            <div className="venture__image">
              <span>NEXT CHAPTER</span>
              <div className="venture__object"><i /><i /><i /></div>
            </div>
            <div className="venture__copy">
              <p>OPEN CONVERSATION</p>
              <h2>GOT SOMETHING<br />OVERLOOKED<br /><em>IN MIND?</em></h2>
              <a href="/contact">Talk to us <Arrow /></a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
