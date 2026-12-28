import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Reveal, Stagger, StaggerItem, type Variants } from '../anim';
import { EVENTS, HOURS } from '../data';

const EASE = [0.22, 1, 0.36, 1] as const;
const up: Variants = { hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };

export default function Events() {
  return (
    <div className="page">
      <section className="page-hero wrap">
        <div className="page-hero-split">
          <Reveal>
            <span className="eyebrow">Gather. Experience.</span>
            <h1 className="h-display">Moments Worth Celebrating</h1>
            <p className="script" style={{ marginTop: 18, fontSize: 'clamp(40px, 3.4vw, 58px)' }}>upcoming evenings</p>
            <p className="lead" style={{ marginTop: 22, maxWidth: 560 }}>
              From intimate tasting evenings to seasonal celebrations, discover experiences designed to bring people together through food, atmosphere, and hospitality.
            </p>
          </Reveal>
          <Reveal variants={{ hidden: { opacity: 0, y: 40, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
            <img className="page-hero-img" style={{ marginTop: 0 }} src="/images/med-evening.jpg" alt="GASTRIVA events" />
          </Reveal>
        </div>
      </section>

      {/* UPCOMING */}
      <section className="section-pad wrap" style={{ paddingBottom: 0 }}>
        <Stagger className="sec-head" staggerChildren={0.1}>
          <StaggerItem>
            <span className="eyebrow">Upcoming Events</span>
            <h2 className="h-section" style={{ marginTop: 16 }}>What’s On at GASTRIVA</h2>
          </StaggerItem>
          <StaggerItem variants={{ hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } } }}>
            <p className="lead">Reservations required for all events.</p>
          </StaggerItem>
        </Stagger>

        <Stagger staggerChildren={0.12}>
          {EVENTS.map((e) => (
            <StaggerItem key={e.slug} className="event-row" variants={up}>
              <div className="event-date">
                <div className="d">{e.day}</div>
                <div className="m">{e.month}</div>
                <div className="time">{e.time}</div>
              </div>
              <div className="event-main">
                <span className="cat">{e.cat}</span>
                <h3>{e.title}</h3>
                <p>{e.excerpt}</p>
              </div>
              <div className="event-side">
                <Link to={`/events/${e.slug}`} className="img-box">
                  <motion.img whileHover={{ scale: 1.05 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} src={e.img} alt={e.title} />
                </Link>
                <Link to={`/events/${e.slug}`} className="btn-link">Discover Event</Link>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="load-more">
          <Reveal>
            <span className="btn-link">Explore More Events</span>
          </Reveal>
        </div>
      </section>

      {/* PRIVATE EVENTS */}
      <section className="section-pad wrap">
        <div className="exp-grid">
          <Reveal variants={{ hidden: { opacity: 0, y: 40, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
            <img src="/images/tabletop.jpg" alt="Private events at GASTRIVA" />
          </Reveal>
          <Reveal>
            <span className="eyebrow">Private Events</span>
            <h2 className="h-section" style={{ marginTop: 16 }}>Celebrate Something Special at GASTRIVA</h2>
            <p className="script" style={{ marginTop: 14, fontSize: 'clamp(40px, 3.4vw, 58px)' }}>made around you</p>
            <p className="lead" style={{ marginTop: 24 }}>
              Planning a birthday, private dinner, or special gathering? Let our team help create an experience worth remembering.
            </p>
            <Link to="/contact" className="btn btn-lime" style={{ marginTop: 30 }}>Enquire About Private Events</Link>
          </Reveal>
        </div>
      </section>

      {/* HOURS */}
      <section className="section-pad wrap">
        <div className="hours-grid">
          <Reveal>
            <span className="eyebrow">Opening Hours</span>
            <h2 className="h-display hours-title" style={{ marginTop: 14 }}>Our Doors Are Open</h2>
            <p className="hours-copy" style={{ fontSize: 16 }}>lunch &amp; dinner daily</p>
            <div className="hours-list">
              {HOURS.map((h) => (
                <div className="hours-row" key={h.day}>
                  <span className="day">{h.day}</span>
                  <span className="time">{h.time}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal variants={{ hidden: { opacity: 0, y: 40, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
            <img className="hours-img" src="/images/winter.jpg" alt="GASTRIVA" />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
