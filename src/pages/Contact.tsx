import { useState } from 'react';
import { Reveal, Stagger, StaggerItem, type Variants } from '../anim';
import { HOURS, ADDRESS, PHONE, EMAIL, MAPS_URL } from '../data';

const EASE = [0.22, 1, 0.36, 1] as const;
const up: Variants = { hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="page">
      <section className="page-hero wrap">
        <div className="page-hero-split">
          <Reveal>
            <span className="eyebrow">We Would Love You</span>
            <h1 className="h-display">Let’s Make Your Next Visit Special</h1>
            <p className="script" style={{ marginTop: 18, fontSize: 'clamp(40px, 3.4vw, 58px)' }}>say hello</p>
            <p className="lead" style={{ marginTop: 22, maxWidth: 560 }}>
              Whether you have a question, a special request, or are planning an event, our team is here to help.
            </p>
          </Reveal>
          <Reveal variants={{ hidden: { opacity: 0, y: 40, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
            <img className="page-hero-img" style={{ marginTop: 0 }} src="/images/dining.jpg" alt="Contact GASTRIVA" />
          </Reveal>
        </div>
      </section>

      {/* CONTACT CARDS */}
      <section className="section-pad wrap">
        <Stagger className="contact-cards" staggerChildren={0.12}>
          <StaggerItem className="contact-card" variants={up}>
            <span className="num">01</span>
            <h3>Visit Us</h3>
            <p className="big">{ADDRESS}</p>
            <p>Miami Beach, Florida</p>
            <a className="btn-link" href={MAPS_URL} target="_blank" rel="noreferrer">Get Directions</a>
          </StaggerItem>
          <StaggerItem className="contact-card" variants={up}>
            <span className="num">02</span>
            <h3>Call Us</h3>
            <p>Have a question about reservations, private dining, or your upcoming visit?</p>
            <p className="big">{PHONE}</p>
            <a className="btn-link" href="tel:+13055550148">Call Our Team</a>
          </StaggerItem>
          <StaggerItem className="contact-card" variants={up}>
            <span className="num">03</span>
            <h3>Write to Us</h3>
            <p>Our team is happy to assist with general enquiries, event requests, and special arrangements.</p>
            <p className="big">{EMAIL}</p>
            <a className="btn-link" href={`mailto:${EMAIL}`}>Send an Email</a>
          </StaggerItem>
        </Stagger>
      </section>

      {/* HOURS + MESSAGE */}
      <section className="section-pad wrap">
        <div className="form-grid">
          <div>
            <Reveal>
              <span className="eyebrow">Opening Hours</span>
              <h2 className="h-section" style={{ marginTop: 16 }}>Our Doors Are Open</h2>
              <p className="script" style={{ marginTop: 14, fontSize: 'clamp(40px, 3.4vw, 58px)' }}>lunch &amp; dinner daily</p>
              <div className="hours-list" style={{ marginTop: 30 }}>
                {HOURS.map((h) => (
                  <div className="hours-row" key={h.day}>
                    <span className="day">{h.day}</span>
                    <span className="time">{h.time}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal variants={{ hidden: { opacity: 0, y: 40, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
              <img className="hours-img" style={{ marginTop: 34 }} src="/images/tabletop.jpg" alt="GASTRIVA" />
            </Reveal>
          </div>

          <Reveal variants={up}>
            <div className="form-card">
              <h3>Send Us a Message</h3>
              <p className="sub">Have something in mind? Leave us a message and our team will get back to you.</p>

              {sent ? (
                <div className="form-success">
                  <span className="t">Thank you — message sent.</span>
                  <span>Our team will get back to you shortly. For immediate reservations, please call {PHONE}.</span>
                  <button className="btn btn-outline" style={{ marginTop: 8 }} onClick={() => setSent(false)}>Send another message</button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <div className="field">
                    <label htmlFor="n">Name</label>
                    <input id="n" type="text" required placeholder="Your name" />
                  </div>
                  <div className="field">
                    <label htmlFor="e">Email</label>
                    <input id="e" type="email" required placeholder="you@email.com" />
                  </div>
                  <div className="field">
                    <label htmlFor="t">Subject</label>
                    <input id="t" type="text" placeholder="Reservation, event, private dining…" />
                  </div>
                  <div className="field">
                    <label htmlFor="m">Message</label>
                    <textarea id="m" required placeholder="Tell us how we can help." />
                  </div>
                  <button type="submit" className="btn btn-lime" style={{ width: '100%' }}>Send Message</button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
