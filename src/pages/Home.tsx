import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Reveal, Stagger, StaggerItem, letterUp, stagger, type Variants } from '../anim';
import { POSTS, HOURS, ADDRESS, MAPS_URL } from '../data';

const MOMENTS = [
  { n: '01', t: 'An Evening to Remember', img: '/images/evening.jpg', span: 'm-wide m-tall' },
  { n: '02', t: 'Crafted in Our Kitchen', img: '/images/plating.jpg', span: 'm-std' },
  { n: '03', t: 'The Beauty of Fresh Ingredients', img: '/images/vegetables.jpg', span: 'm-std' },
  { n: '04', t: 'Flavors Worth Sharing', img: '/images/seafood.jpg', span: 'm-wide m-std' },
  { n: '05', t: 'Gather Around the Table', img: '/images/tabletop.jpg', span: 'm-std' },
  { n: '06', t: 'The Art of Fine Dining', img: '/images/table.jpg', span: 'm-std' },
];

const MENU_CARDS = [
  { t: 'Starters', n: '01', p: 'A beautiful beginning with fresh ingredients and delicate flavors.', img: '/images/burrata.jpg' },
  { t: 'Main Courses', n: '02', p: 'Signature creations inspired by Mediterranean culinary traditions.', img: '/images/seafood.jpg' },
  { t: 'Desserts', n: '03', p: 'A sweet finishing touch, crafted to make every moment memorable.', img: '/images/dessert.jpg' },
  { t: 'Drinks & Beverages', n: '04', p: 'A curated selection of refreshing drinks and thoughtfully paired beverages.', img: '/images/drinks.jpg' },
];

const CELEBRATE = [
  {
    t: 'Reserve Your Experience',
    p: 'Make your next occasion unforgettable with a beautifully prepared table and warm hospitality.',
    btn: 'Book Your Table',
    to: '/reservation',
    img: '/images/interior.jpg',
  },
  {
    t: 'Enjoy at Home',
    p: 'Bring the KUWALA experience home with a selection of dishes prepared fresh for you.',
    btn: 'Explore Takeaway',
    to: '/menu',
    img: '/images/takeaway.webp',
  },
  {
    t: 'Private Dining',
    p: 'Celebrate life’s special moments in an intimate setting designed around you.',
    btn: 'Enquire Now',
    to: '/contact',
    img: '/images/dining2.jpg',
  },
];

export default function Home() {
  return (
    <div className="page">
      {/* ===== HERO ===== */}
      <section className="hero wrap">
        {/* Background hero video (Ken Burns loop of the garden image) */}
        <video className="hero-bg-video" autoPlay muted loop playsInline poster="/images/hero-bg.jpg">
          <source src="/video/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="hero-bg-overlay" />

        <motion.div className="hero-word" variants={stagger(0.07, 0.1)} initial="hidden" animate="visible">
          {'KUWALA'.split('').map((ch, i) => (
            <motion.span key={i} className="ch" variants={letterUp} custom={i}>
              {ch}
            </motion.span>
          ))}
        </motion.div>

        <div className="hero-grid">
          <div className="hero-left">
            <Reveal variants={fadeUp2}>
              <span className="eyebrow">EST. 2026 · MIAMI BEACH</span>
              <h1 className="h-display" style={{ fontSize: 'clamp(40px, 3.6vw, 68px)', marginTop: 18 }}>
                The Art of Fine Dining
              </h1>
              <div className="info-rows">
                <div className="info-row"><span className="k">Cuisine</span><span className="v">Mediterranean</span></div>
                <div className="info-row"><span className="k">Location</span><span className="v">Miami Beach, FL</span></div>
                <div className="info-row"><span className="k">Open</span><span className="v">Daily from 12:00 PM</span></div>
              </div>
              <div className="hero-btns">
                <Link to="/menu" className="btn btn-lime">Explore Our Menu</Link>
                <Link to="/reservation" className="btn btn-outline">Reserve a Table</Link>
              </div>
            </Reveal>
          </div>

          <div className="hero-img-wrap">
            <Reveal variants={scaleUpImg}>
              <img className="hero-img" src="/images/hero-bg.jpg" alt="Kuwala Gardens" />
            </Reveal>
            <div className="badge-rotor">
              <div className="disc">
                <svg viewBox="0 0 150 150">
                  <defs>
                    <path id="c" d="M75,75 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
                  </defs>
                  <circle cx="75" cy="75" r="56" fill="none" stroke="#0b0b0a" strokeWidth="2" strokeDasharray="4 6" />
                  <text>
                    <textPath href="#c">KUWALA · MIAMI BEACH · MEDITERRANEAN FINE DINING · </textPath>
                  </text>
                </svg>
              </div>
            </div>
          </div>

          <div className="hero-right">
            <Reveal variants={fadeSlideR}>
              <h2>A Taste of Something Extraordinary</h2>
              <p className="lead" style={{ marginTop: 22 }}>
                Discover the beauty of Mediterranean cuisine, where seasonal ingredients, timeless recipes, and modern culinary artistry come together in every unforgettable bite.
              </p>
              <p className="script hero-script">Crafted with passion. Served with purpose.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== WELCOME / PHILOSOPHY ===== */}
      <section className="section-pad wrap">
        <div className="philosophy" style={{ position: 'relative', overflow: 'hidden' }}>
          <div className="philo-imgs">
            <img className="philo-img l" src="/images/herbs.jpg" alt="" />
            <img className="philo-img r" src="/images/fish.jpg" alt="" />
          </div>
          <Reveal>
            <span className="eyebrow">Welcome to KUWALA</span>
            <h2 className="h-section" style={{ marginTop: 16, maxWidth: 900, marginInline: 'auto' }}>
              Where Every Meal Becomes a Memory
            </h2>
            <p className="lead" style={{ marginTop: 26 }}>
              At KUWALA, dining is more than simply enjoying a meal. It is an experience shaped by exceptional flavors, thoughtful details, and genuine hospitality. Inspired by the Mediterranean lifestyle, our kitchen celebrates fresh ingredients, authentic traditions, and contemporary creativity.
            </p>
            <Link to="/about" className="btn-link">Discover Our Story</Link>
          </Reveal>
        </div>
      </section>

      {/* ===== A FEAST FOR THE SENSES ===== */}
      <section className="section-pad wrap">
        <Stagger className="sec-head" staggerChildren={0.1}>
          <StaggerItem>
            <span className="eyebrow">A Feast for the Senses</span>
            <h2 className="h-section" style={{ marginTop: 16 }}>moments &amp; plates</h2>
          </StaggerItem>
          <StaggerItem variants={fadeSlideR}>
            <p className="lead">From beautifully prepared dishes to intimate dining moments, every detail tells a story worth experiencing.</p>
          </StaggerItem>
        </Stagger>

        <Stagger className="moments-grid" staggerChildren={0.12}>
          {MOMENTS.map((m) => (
            <StaggerItem key={m.n} className={`moment ${m.span}`} variants={fadeUp2}>
              <div className="img-box">
                <motion.img
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  src={m.img}
                  alt={m.t}
                />
              </div>
              <div className="cap">
                <span className="num">{m.n}</span>
                <h3>{m.t}</h3>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ===== DISCOVER OUR CUISINE ===== */}
      <section className="section-pad wrap">
        <Stagger className="sec-head" staggerChildren={0.1}>
          <StaggerItem>
            <span className="eyebrow">Discover Our Cuisine</span>
            <h2 className="h-section" style={{ marginTop: 16 }}>A Menu Inspired by the Mediterranean</h2>
            <p className="script" style={{ marginTop: 14 }}>seasonal &amp; timeless</p>
          </StaggerItem>
          <StaggerItem variants={fadeSlideR}>
            <p className="lead">
              A thoughtful collection of seasonal creations, timeless favorites, and modern interpretations, prepared with care and served with elegance.
            </p>
            <Link to="/menu" className="btn-link" style={{ marginTop: 8 }}>Explore Full Menu</Link>
          </StaggerItem>
        </Stagger>

        <Stagger className="menu-cards" staggerChildren={0.12}>
          {MENU_CARDS.map((c) => (
            <StaggerItem key={c.n} className="menu-card" variants={scaleUpCard}>
              <div className="top">
                <h3>{c.t}</h3>
                <span className="num">{c.n}</span>
              </div>
              <p>{c.p}</p>
              <Link to="/menu" className="img-box">
                <motion.img whileHover={{ scale: 1.06 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} src={c.img} alt={c.t} />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ===== MORE THAN A MEAL ===== */}
      <section className="section-pad wrap">
        <Stagger className="sec-head" staggerChildren={0.1}>
          <StaggerItem>
            <span className="eyebrow">More Than a Meal</span>
            <h2 className="h-section" style={{ marginTop: 16 }}>Made for Moments Worth Sharing</h2>
            <p className="script" style={{ marginTop: 14 }}>celebrate with us</p>
          </StaggerItem>
          <StaggerItem variants={fadeSlideR}>
            <p className="lead">
              Whether it is an intimate dinner, a special celebration, or a spontaneous evening with friends, KUWALA creates the perfect setting for meaningful moments.
            </p>
          </StaggerItem>
        </Stagger>

        <Stagger className="celebrate-grid" staggerChildren={0.14}>
          {CELEBRATE.map((c) => (
            <StaggerItem key={c.t} className="celebrate-card" variants={fadeUp2}>
              <Link to={c.to} className="img-box">
                <motion.img whileHover={{ scale: 1.06 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} src={c.img} alt={c.t} />
              </Link>
              <div className="body">
                <h3>{c.t}</h3>
                <p>{c.p}</p>
                <Link to={c.to} className="btn btn-lime">{c.btn}</Link>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ===== STORIES & INSPIRATION ===== */}
      <section className="section-pad wrap">
        <Stagger className="sec-head" staggerChildren={0.1}>
          <StaggerItem>
            <span className="eyebrow">Stories &amp; Inspiration</span>
            <h2 className="h-section" style={{ marginTop: 16 }}>A Little More About Our World</h2>
            <p className="script" style={{ marginTop: 14 }}>from our journal</p>
          </StaggerItem>
          <StaggerItem variants={fadeSlideR}>
            <p className="lead">
              Explore culinary inspiration, seasonal discoveries, kitchen stories, and the people behind every plate.
            </p>
            <Link to="/journal" className="btn-link" style={{ marginTop: 8 }}>Explore All Stories</Link>
          </StaggerItem>
        </Stagger>

        <Stagger className="journal-grid" staggerChildren={0.12}>
          {POSTS.slice(0, 3).map((p) => (
            <StaggerItem key={p.slug} className="journal-card" variants={fadeUp2}>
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
      </section>

      {/* ===== OPENING HOURS ===== */}
      <section className="section-pad wrap">
        <div className="hours-grid">
          <Reveal>
            <span className="eyebrow">Opening Hours</span>
            <h2 className="h-display hours-title" style={{ marginTop: 14 }}>Your Table Is Waiting</h2>
            <p className="hours-copy">
              Join us for a relaxed lunch, a beautiful dinner, or an evening worth remembering. Our doors are open for memorable food and genuine hospitality.
            </p>
            <div className="hours-list">
              {HOURS.map((h) => (
                <div className="hours-row" key={h.day}>
                  <span className="day">{h.day}</span>
                  <span className="time">{h.time}</span>
                </div>
              ))}
            </div>
            <div className="addr-block">
              <div className="k">Address</div>
              <p>{ADDRESS}</p>
              <a className="btn-link" href={MAPS_URL} target="_blank" rel="noreferrer">Get Directions</a>
            </div>
          </Reveal>
          <Reveal variants={scaleUpImg}>
            <img className="hours-img" src="/images/dining.jpg" alt="your table awaits" />
          </Reveal>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="section-pad wrap cta-band">
        <Reveal>
          <p className="cta-script script">Good Food. Great Company. Unforgettable Moments.</p>
        </Reveal>
        <Stagger className="cta-collage" staggerChildren={0.12}>
          <StaggerItem variants={scaleUpImg}>
            <img className="side-img" src="/images/table.jpg" alt="" />
          </StaggerItem>
          <StaggerItem variants={fadeUp2}>
            <div className="cta-card">
              <h2>Make your next dining experience a little more extraordinary.</h2>
              <p>Reservations are recommended, especially for weekends and special occasions.</p>
              <div className="btns">
                <Link to="/reservation" className="btn btn-lime">Reserve Your Table</Link>
                <Link to="/menu" className="btn btn-outline">Explore Our Menu</Link>
              </div>
            </div>
          </StaggerItem>
          <StaggerItem variants={scaleUpImg}>
            <img className="side-img" src="/images/tabletop.jpg" alt="" />
          </StaggerItem>
        </Stagger>
      </section>
    </div>
  );
}

/* local variant presets (kept here to stay close to the page) */
const EASE = [0.22, 1, 0.36, 1] as const;
const fadeUp2: Variants = { hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };
const fadeSlideR: Variants = { hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } } };
const scaleUpImg: Variants = { hidden: { opacity: 0, y: 40, scale: 0.97 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.85, ease: EASE } } };
const scaleUpCard: Variants = { hidden: { opacity: 0, y: 28, scale: 0.97 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } } };
