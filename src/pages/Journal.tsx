import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Reveal, Stagger, StaggerItem, type Variants } from '../anim';
import { POSTS } from '../data';

const EASE = [0.22, 1, 0.36, 1] as const;
const up: Variants = { hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };

export default function Journal() {
  const [featured, ...rest] = POSTS;

  return (
    <div className="page">
      <section className="page-hero wrap">
        <div className="page-hero-split">
          <Reveal>
            <span className="eyebrow">Notes From Our World</span>
            <h1 className="h-display">The GASTRIVA Journal</h1>
            <p className="script" style={{ marginTop: 18, fontSize: 'clamp(40px, 3.4vw, 58px)' }}>stories &amp; inspiration</p>
            <p className="lead" style={{ marginTop: 22, maxWidth: 560 }}>
              Discover the stories behind our cuisine, the inspiration behind our creations, and the moments that make dining memorable.
            </p>
          </Reveal>
          <Reveal variants={{ hidden: { opacity: 0, y: 40, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
            <img className="page-hero-img" style={{ marginTop: 0 }} src="/images/journal-hero.jpg" alt="GASTRIVA journal" />
          </Reveal>
        </div>
      </section>

      {/* FEATURED */}
      <section className="section-pad wrap" style={{ paddingBottom: 0 }}>
        <Stagger className="featured-card" staggerChildren={0.12}>
          <StaggerItem variants={{ hidden: { opacity: 0, y: 40, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }} className="img-box">
            <Link to={`/journal/${featured.slug}`} style={{ display: 'block', width: '100%', height: '100%' }}>
              <img src={featured.img} alt={featured.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Link>
          </StaggerItem>
          <StaggerItem variants={up} className="body">
            <span className="tag">Featured Story</span>
            <h2>{featured.title}</h2>
            <div className="meta" style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 13, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              <span style={{ color: 'var(--lime)' }}>{featured.cat}</span>
              <span style={{ color: 'var(--muted)' }}>·</span>
              <span style={{ color: 'var(--muted)' }}>{featured.date}</span>
            </div>
            <p>{featured.excerpt}</p>
            <Link to={`/journal/${featured.slug}`} className="btn btn-lime">Read Story</Link>
          </StaggerItem>
        </Stagger>
      </section>

      {/* MORE STORIES */}
      <section className="section-pad wrap">
        <Reveal>
          <span className="eyebrow">More Stories</span>
          <p className="script" style={{ marginTop: 12, fontSize: 'clamp(40px, 3.4vw, 58px)' }}>fresh from the kitchen</p>
        </Reveal>

        <Stagger className="journal-grid" staggerChildren={0.12} style={{ marginTop: '40px' }}>
          {rest.map((p) => (
            <StaggerItem key={p.slug} className="journal-card" variants={up}>
              <Link to={`/journal/${p.slug}`} className="img-box">
                <motion.img whileHover={{ scale: 1.06 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} src={p.img} alt={p.title} />
              </Link>
              <div className="body">
                <div className="meta">
                  <span className="cat">{p.cat}</span>
                  <span className="dot">·</span>
                  <span className="date">{p.date}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <span className="read">
                  Read Story
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="load-more">
          <Reveal>
            <span className="btn-link">Load More Stories</span>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad wrap">
        <div style={{ textAlign: 'center', maxWidth: 860, marginInline: 'auto' }}>
          <Reveal>
            <p className="script" style={{ fontSize: 'clamp(44px, 4.4vw, 76px)' }}>Stay Inspired. Stay Hungry.</p>
            <p className="lead" style={{ marginTop: 24, marginInline: 'auto' }}>
              Join us at GASTRIVA and experience the stories behind every plate.
            </p>
            <div className="hero-btns" style={{ justifyContent: 'center', marginTop: 34 }}>
              <Link to="/menu" className="btn btn-lime">Explore Our Menu</Link>
              <Link to="/reservation" className="btn btn-outline">Reserve a Table</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
