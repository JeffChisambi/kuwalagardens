import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal, Stagger, StaggerItem, type Variants } from '../anim';
import { HOURS } from '../data';

const EASE = [0.22, 1, 0.36, 1] as const;
const up: Variants = { hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };

export default function Reservation() {
  const [sent, setSent] = useState(false);

  return (
    <div className="page">
      <section className="page-hero wrap">
        <div className="page-hero-split">
          <Reveal>
            <span className="eyebrow">Your Table Awaits</span>
            <h1 className="h-display">Reserve Your Table</h1>
            <p className="script" style={{ marginTop: 18, fontSize: 'clamp(40px, 3.4vw, 58px)' }}>see you soon</p>
            <p className="lead" style={{ marginTop: 22, maxWidth: 560 }}>
              Make time for great food, meaningful conversations, and an unforgettable dining experience at GASTRIVA.
            </p>
          </Reveal>
          <Reveal variants={{ hidden: { opacity: 0, y: 40, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
            <img className="page-hero-img" style={{ marginTop: 0 }} src="/images/interior.jpg" alt="Reserve a table at GASTRIVA" />
          </Reveal>
        </div>
      </section>

      <section className="section-pad wrap" style={{ paddingBottom: 0 }}>
        <Stagger className="sec-head" staggerChildren={0.1}>
          <StaggerItem>
            <span className="eyebrow">Plan Your Visit</span>
            <h2 className="h-section" style={{ marginTop: 16 }}>Tell us a little about your visit and our team will be happy to assist with your reservation.</h2>
          </StaggerItem>
        </Stagger>
      </section>

      <section className="section-pad wrap">
        <div className="form-grid">
          <Reveal variants={up}>
            <div className="form-card">
              <h3>Reservation Request</h3>
              <p className="sub">We will confirm availability by email or phone.</p>

              {sent ? (
                <div className="form-success">
                  <span className="t">Request received.</span>
                  <span>Thank you — we’ve received your reservation request and will confirm your table shortly.</span>
                  <button className="btn btn-outline" style={{ marginTop: 8 }} onClick={() => setSent(false)}>Make another request</button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="g">Guests</label>
                      <select id="g" defaultValue="2">
                        <option value="1">1 guest</option>
                        <option value="2">2 guests</option>
                        <option value="3">3 guests</option>
                        <option value="4">4 guests</option>
                        <option value="5">5 guests</option>
                        <option value="6">6+ guests</option>
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="d">Date</label>
                      <input id="d" type="date" required />
                    </div>
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="t">Time</label>
                      <input id="t" type="time" required defaultValue="18:00" />
                    </div>
                    <div className="field">
                      <label htmlFor="pn">Phone</label>
                      <input id="pn" type="tel" required placeholder="Your phone number" />
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="nm">Name</label>
                    <input id="nm" type="text" required placeholder="Your name" />
                  </div>
                  <div className="field">
                    <label htmlFor="em">Email</label>
                    <input id="em" type="email" required placeholder="you@email.com" />
                  </div>
                  <div className="field">
                    <label htmlFor="nt">Special Requests</label>
                    <textarea id="nt" placeholder="Dietary requirements, occasions, private dining…" />
                  </div>
                  <button type="submit" className="btn btn-lime" style={{ width: '100%' }}>Request Reservation</button>
                </form>
              )}
            </div>
          </Reveal>

          <div>
            <Reveal>
              <div className="form-card">
                <span className="eyebrow">Planning Your Visit?</span>
                <p className="lead" style={{ marginTop: 16 }}>
                  We recommend booking in advance, especially for weekends and special occasions. For private dining or larger groups, please contact our team directly.
                </p>
                <Link to="/contact" className="btn btn-outline" style={{ marginTop: 24 }}>Contact Our Team</Link>
              </div>
            </Reveal>

            <Reveal variants={{ hidden: { opacity: 0, y: 40, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
              <div className="form-card" style={{ marginTop: 28 }}>
                <span className="eyebrow">Opening Hours</span>
                <div className="hours-list" style={{ marginTop: 20 }}>
                  {HOURS.map((h) => (
                    <div className="hours-row" key={h.day}>
                      <span className="day">{h.day}</span>
                      <span className="time">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal variants={{ hidden: { opacity: 0, y: 40, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
              <img className="hours-img" style={{ marginTop: 28 }} src="/images/table.jpg" alt="your table awaits" />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
