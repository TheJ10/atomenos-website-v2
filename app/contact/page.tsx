import type { Metadata } from 'next';
import { Chrome, SiteFooter, Arrow } from '../../components/chrome';
import { Faq, ContactForm } from '../../components/faq';

export const metadata: Metadata = {
  title: 'Contact — Atomenos',
  description: 'Good things start with an open door.'
};

export default function ContactPage() {
  return (
    <>
      <Chrome index="07" />
      <main>
        <section className="contact section" style={{ minHeight: '58vh', paddingTop: '20vh' }}>
          <div className="contact__glow" />
          <p className="section-tag"><i /> 06 — START A CONVERSATION</p>
          <h2>GOOD THINGS<br />START WITH<br /><em>AN OPEN DOOR.</em></h2>
          <a className="contact__mail" href="mailto:hello@atomenos.com">HELLO@ATOMENOS.COM <Arrow /></a>
          <div className="social-row">
            <a href="#">LINKEDIN</a>
            <a href="#">X / TWITTER</a>
            <a href="#">INSTAGRAM</a>
          </div>
        </section>

        <section className="contact-page__form section">
          <div className="section-tag"><i /> BUSINESS INQUIRY</div>
          <h2>TELL US<br /><em>WHAT&rsquo;S ON<br />YOUR MIND.</em></h2>
          <div className="form-grid">
            <ContactForm />

            <div className="map-box">
              <div className="hero__grid" />
              <span>ATOMENOS · INDIA / GLOBAL</span>
              <div className="map-pin" />
            </div>
          </div>
        </section>

        <section className="faq section">
          <div className="section-tag"><i /> FREQUENTLY ASKED</div>
          <h2>QUESTIONS<br /><em>WE GET A LOT.</em></h2>
          <Faq />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
