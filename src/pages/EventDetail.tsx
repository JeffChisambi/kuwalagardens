import { Link } from 'react-router-dom';
import { Reveal, type Variants } from '../anim';
import { EVENTS } from '../data';

const EASE = [0.22, 1, 0.36, 1] as const;

export default function EventDetail({ slug }: { slug: string }) {
  const idx = EVENTS.findIndex((e) => e.slug === slug);
  const ev = EVENTS[idx];
  if (!ev) {
    return (
      <div className="page wrap section-pad">
        <p>Event not found.</p>
        <Link to="/events" className="btn-link" style={{ marginTop: 20, display: 'inline-block' }}>Back to Events</Link>
      </div>
    );
  }

  const prev = EVENTS[(idx - 1 + EVENTS.length) % EVENTS.length];
  const next = EVENTS[(idx + 1) % EVENTS.length];

  const variants: Variants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };

  return (
    <div className="page">
      <div className="wrap section-pad" style={{ paddingBottom: 0 }}>
        <Link to="/events" className="back-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
          Back to Events
        </Link>

        <article className="article">
          <Reveal>
            <div className="meta">
              <span className="cat">{ev.cat}</span>
              <span className="dot" style={{ color: 'var(--muted)' }}>·</span>
              <span className="date">{ev.date}</span>
            </div>
            <h1>{ev.title}</h1>
            <p className="standfirst" style={{ fontSize: 18, color: 'var(--lime)', fontWeight: 600, letterSpacing: '0.04em' }}>
              {ev.time}
            </p>
          </Reveal>
          <Reveal variants={{ hidden: { opacity: 0, y: 40, scale: 0.99 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
            <img className="hero-img" src={ev.img} alt={ev.title} />
          </Reveal>

          <div className="prose">
            {ev.body.map((b, i) => (
              <Reveal key={i} variants={variants}>
                {b.h && <h2>{b.h}</h2>}
                <p>{b.p}</p>
              </Reveal>
            ))}
          </div>

          <div className="event-info">
            <h3>Event Information</h3>
            <dl>
              <div><dt>Date</dt><dd>{ev.date}</dd></div>
              <div><dt>Time</dt><dd>{ev.time}</dd></div>
              <div><dt>Venue</dt><dd>GASTRIVA Restaurant</dd></div>
              <div><dt>Location</dt><dd>Miami Beach, Florida</dd></div>
              <div><dt>Reservations</dt><dd>Required</dd></div>
            </dl>
            <Link to="/reservation" className="btn btn-lime" style={{ marginTop: 28 }}>Reserve Your Place</Link>
          </div>
        </article>

        <div className="prev-next">
          <Link to={`/events/${prev.slug}`}>
            <span className="k">Previous Event</span>
            <span className="t">{prev.title}</span>
          </Link>
          <Link to={`/events/${next.slug}`} style={{ textAlign: 'right', alignItems: 'flex-end' }}>
            <span className="k">Next Event</span>
            <span className="t">{next.title}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
