'use client';

import Image from 'next/image';
import { Chrome, SiteFooter, Arrow } from './chrome';

export function HomePage() {
  return (
    <>
      <Chrome index="01" showLoader />
      <main id="top">
        <section className="hero">
          <div className="hero__grid" />
          <p className="hero__intro">A long-term company for curious people, useful ideas, and ventures made to matter.</p>
          <div className="hero__orb" aria-hidden="true"><div /><div /><div /></div>
          <h1>WE BUILD<br /><span>WHAT&rsquo;S</span><br />NEXT TO LAST.</h1>
          <div className="hero__bottom">
            <a href="#about" className="round-link"><Arrow /></a>
            <p>Researching the overlooked.<br />Building with uncommon care.</p>
            <span className="scroll-note">SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-tag"><i /> 01 — ABOUT ATOMENOS</div>
          <div className="about__copy">
            <h2>WE DON&rsquo;T FOLLOW<br />SECTORS. WE <em>FOLLOW<br />FRICTION.</em></h2>
            <p>Atomenos is a parent company. We get close to the real world, locate the overlooked points of possibility, then build the ventures that deserve to exist.</p>
          </div>
          <div className="about__figure">
            <span>FROM AN ATOM, A SYSTEM.</span>
            <Image src="/logo.jpeg" alt="Atomenos mark" width={560} height={560} />
            <small>001 / THE ATOMENOS MARK</small>
          </div>
        </section>

        <section className="philosophy section" id="philosophy">
          <div className="section-tag"><i /> 02 — OUR PHILOSOPHY</div>
          <h2>DEPTH BEFORE<br /><em>DISTANCE.</em></h2>
          <div className="philosophy__statement">
            <p>We do the unglamorous work first: listen, observe, map the system. Then we make a deliberate move.</p>
            <span>— A method for the next twenty years</span>
          </div>
          <div className="principles">
            <article><b>01</b><h3>OBSERVE<br />CLOSELY</h3><p>Every real advantage starts with a better view of the problem.</p></article>
            <article><b>02</b><h3>MAKE THE<br />USEFUL THING</h3><p>Craft is the bridge between an insight and a habit.</p></article>
            <article><b>03</b><h3>BUILD FOR<br />STAYING POWER</h3><p>We value what compounds: trust, teams, and thoughtful systems.</p></article>
          </div>
        </section>

        <section className="industries section">
          <div className="section-tag"><i /> 03 — WHERE WE BEGIN</div>
          <div className="industries__head">
            <h2>DIFFERENT WORLDS.<br /><em>ONE STANDARD.</em></h2>
            <p>We are industry agnostic by design. Our first chapters happen to begin where experience and operations meet.</p>
          </div>
          <div className="industry-list">
            <div><span>01</span><h3>Technology</h3><p>Tools that respect the intelligence of their users.</p><Arrow /></div>
            <div><span>02</span><h3>Hospitality</h3><p>Experiences built around human attention.</p><Arrow /></div>
            <div><span>03</span><h3>Uncharted</h3><p>The next meaningful problem is already out there.</p><Arrow /></div>
          </div>
        </section>

        <section className="thinking section">
          <div className="section-tag"><i /> 04 — HOW WE THINK</div>
          <div className="thinking__stage">
            <p className="thinking__small">A compact, repeatable practice</p>
            <h2>LOOK<br /><span>DEEPER.</span><br />MAKE<br />BETTER.</h2>
            <div className="thinking__diagram"><i /><i /><i /><b>?</b></div>
            <p className="thinking__note">The work moves from signal to insight, insight to venture, venture to an enduring system.</p>
          </div>
        </section>

        <section className="venture section" id="ventures">
          <div className="section-tag"><i /> 05 — FEATURED VENTURE</div>
          <div className="venture__card">
            <div className="venture__image">
              <span>IN DEVELOPMENT</span>
              <div className="venture__object"><i /><i /><i /></div>
            </div>
            <div className="venture__copy">
              <p>FIRST VENTURE / 2026</p>
              <h2>MAKING THE<br />EVERYDAY FEEL<br /><em>CONSIDERED.</em></h2>
              <a href="/case-studies">Explore the venture <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="journal section" id="journal">
          <div className="section-tag"><i /> 06 — FROM THE JOURNAL</div>
          <div className="journal__head">
            <h2>NOTES FROM<br />THE <em>WORK.</em></h2>
            <a href="/journal">View all writing <Arrow /></a>
          </div>
          <div className="journal__grid">
            <article><span>01.06.26</span><h3>On paying attention before making a move.</h3><p>Perspective</p></article>
            <article><span>14.05.26</span><h3>What patient companies have in common.</h3><p>Field notes</p></article>
            <article><span>22.03.26</span><h3>A case for a little more friction.</h3><p>Perspective</p></article>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact__glow" />
          <p className="section-tag"><i /> 07 — START A CONVERSATION</p>
          <h2>GOOD THINGS<br />START WITH<br /><em>AN OPEN DOOR.</em></h2>
          <a className="contact__mail" href="mailto:hello@atomenos.com">HELLO@ATOMENOS.COM <Arrow /></a>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
