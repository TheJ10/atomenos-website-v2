import type { Metadata } from 'next';
import { Chrome, SiteFooter, Arrow } from '../../components/chrome';
import { PageHeader } from '../../components/page-header';
import { CapabilitySelector } from '../../components/capability-selector';

export const metadata: Metadata = {
  title: 'Services — Atomenos',
  description: 'One standard, applied across different worlds.'
};

export default function ServicesPage() {
  return (
    <>
      <Chrome index="03" />
      <main>
        <PageHeader
          eyebrow="02 — SERVICES"
          title={<>ONE STANDARD.<br /><em>MANY WORLDS.</em></>}
          sub="We don't sell a fixed menu of services. We apply the same method to whichever world we're in — select one below to see how it plays out."
        />

        <section className="services section">
          <div className="section-tag"><i /> SELECT A CAPABILITY</div>
          <h2>WHERE WE&rsquo;RE<br /><em>PUT TO WORK.</em></h2>
          <CapabilitySelector />
        </section>

        <section className="philosophy section">
          <div className="section-tag"><i /> HOW ENGAGEMENTS START</div>
          <h2>DEPTH BEFORE<br /><em>DISTANCE.</em></h2>
          <div className="principles">
            <article><b>01</b><h3>A SHORT<br />CONVERSATION</h3><p>We talk plainly about the problem before we talk about a scope.</p></article>
            <article><b>02</b><h3>A SMALL<br />FIRST STEP</h3><p>We'd rather ship a narrow, working piece than propose a broad one.</p></article>
            <article><b>03</b><h3>A LONG<br />RELATIONSHIP</h3><p>The good work usually starts after the first deliverable, not before.</p></article>
          </div>
        </section>

        <section className="venture section">
          <div className="section-tag"><i /> READY WHEN YOU ARE</div>
          <div className="venture__card">
            <div className="venture__image">
              <span>START A PROJECT</span>
              <div className="venture__object"><i /><i /><i /></div>
            </div>
            <div className="venture__copy">
              <p>NEXT STEP</p>
              <h2>TELL US WHAT<br />FEELS<br /><em>OVERLOOKED.</em></h2>
              <a href="/contact">Start a conversation <Arrow /></a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
