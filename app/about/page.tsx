import type { Metadata } from 'next';
import Image from 'next/image';
import { Chrome, SiteFooter, Arrow } from '../../components/chrome';
import { PageHeader } from '../../components/page-header';

export const metadata: Metadata = {
  title: 'About — Atomenos',
  description: 'A long-term company for curious people, useful ideas, and ventures made to matter.'
};

export default function AboutPage() {
  return (
    <>
      <Chrome index="02" />
      <main>
        <PageHeader
          eyebrow="01 — ABOUT ATOMENOS"
          title={<>A LONG VIEW,<br /><em>FROM DAY ONE.</em></>}
          sub="Atomenos is built the way we build everything else: slowly, deliberately, and for longer than feels comfortable."
        />

        {/* STORY */}
        <section className="about section">
          <div className="section-tag"><i /> STORY</div>
          <div className="about__copy">
            <h2>STARTED BY<br />PEOPLE WHO <em>STAY<br />TOO LONG.</em></h2>
            <p>Atomenos began as a shared frustration with things built to be sold rather than used. We set out to build a company that measures itself in decades, not exit multiples.</p>
          </div>
          <div className="about__figure">
            <span>FROM AN ATOM, A SYSTEM.</span>
            <Image src="/logo.jpeg" alt="Atomenos mark" width={560} height={560} />
            <small>002 / OUR ORIGIN MARK</small>
          </div>
        </section>

        {/* MISSION / VISION */}
        <section className="philosophy section">
          <div className="section-tag"><i /> MISSION &amp; VISION</div>
          <h2>WHY WE&rsquo;RE<br /><em>HERE.</em></h2>
          <div className="duo">
            <article>
              <b>MISSION</b>
              <h3>BUILD THINGS<br />WORTH KEEPING</h3>
              <p>To find the overlooked corners of real industries and build the tools, systems, and ventures that quietly make them better.</p>
            </article>
            <article>
              <b>VISION</b>
              <h3>A COMPANY THAT<br />COMPOUNDS</h3>
              <p>To become the kind of parent company where every new venture makes the next one easier to build well.</p>
            </article>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="timeline section">
          <div className="section-tag"><i /> TIMELINE</div>
          <div className="industries__head">
            <h2>HOW WE<br /><em>GOT HERE.</em></h2>
            <p>A short company, a long plan. The chapters so far.</p>
          </div>
          <div className="timeline-list">
            <div>
              <span>2026</span>
              <h3>Atomenos is founded</h3>
              <p>The company takes shape around a single standard, applied across unrelated industries.</p>
              <Arrow />
            </div>
            <div>
              <span>2026</span>
              <h3>First venture enters development</h3>
              <p>Research begins on the overlooked friction points in everyday operations.</p>
              <Arrow />
            </div>
            <div>
              <span>2027</span>
              <h3>Second chapter opens</h3>
              <p>A new world, same standard — the next venture begins its research phase.</p>
              <Arrow />
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="philosophy section">
          <div className="section-tag"><i /> VALUES</div>
          <h2>WHAT WE<br /><em>WON&rsquo;T TRADE.</em></h2>
          <div className="principles">
            <article><b>01</b><h3>PATIENCE<br />OVER PACE</h3><p>We'd rather be right in three years than fast this quarter.</p></article>
            <article><b>02</b><h3>CRAFT AS<br />STANDARD</h3><p>The unglamorous details are the whole job, not a finishing touch.</p></article>
            <article><b>03</b><h3>TRUST<br />COMPOUNDS</h3><p>Every relationship we keep is worth more than the one we could win faster.</p></article>
          </div>
        </section>

        {/* TEAM */}
        <section className="team section">
          <div className="section-tag"><i /> TEAM</div>
          <div className="industries__head">
            <h2>SMALL BY<br /><em>DESIGN.</em></h2>
            <p>A compact team of operators, builders, and researchers working across every venture.</p>
          </div>
          <div className="team__grid">
            {[
              ['H.R.', 'Harish', 'Founder'],
              ['R.K.', 'Rahul', 'Product & Systems'],
              ['K.N.', 'Kiran', 'Research'],
              ['S.M.', 'Saruk', 'Design & Brand']
            ].map(([initials, name, role]) => (
              <article key={name}>
                <div className="team__avatar">{initials}</div>
                <div>
                  <h4>{name}</h4>
                  <p>{role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="venture section">
          <div className="section-tag"><i /> JOIN US</div>
          <div className="venture__card">
            <div className="venture__image">
              <span>WE&rsquo;RE HIRING</span>
              <div className="venture__object"><i /><i /><i /></div>
            </div>
            <div className="venture__copy">
              <p>OPEN ROLES / ONGOING</p>
              <h2>BUILD THE<br />NEXT CHAPTER<br /><em>WITH US.</em></h2>
              <a href="/contact">Get in touch <Arrow /></a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
