import { Link } from 'react-router-dom';
import { Reveal, Stagger, StaggerItem, type Variants } from '../anim';

const VALUES = [
  { n: '01', t: 'Quality First', p: 'We carefully select ingredients that bring freshness, character, and exceptional flavor to every dish.' },
  { n: '02', t: 'Inspired by Tradition', p: 'Our cuisine celebrates the timeless techniques and flavors that make Mediterranean food so special.' },
  { n: '03', t: 'Made with Passion', p: 'Every creation begins with curiosity, creativity, and a genuine love for the culinary craft.' },
];

const EASE = [0.22, 1, 0.36, 1] as const;
const up: Variants = { hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };

export default function About() {
  return (
    <div className="page">
      {/* HERO */}
      <section className="page-hero wrap">
        <Reveal>
          <span className="eyebrow">Our Story</span>
          <h1 className="h-display">From Passion to the Perfect Plate</h1>
          <p className="script" style={{ marginTop: 20, fontSize: 'clamp(40px, 3.4vw, 58px)' }}>since day one</p>
          <p className="lead" style={{ marginTop: 26, maxWidth: 620 }}>
            A journey inspired by Mediterranean flavors, guided by creativity, and brought to life through the joy of sharing exceptional food.
          </p>
        </Reveal>
        <Stagger className="about-hero-imgs" staggerChildren={0.12}>
          <StaggerItem variants={{ hidden: { opacity: 0, y: 40, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
            <img src="/images/chef-table.jpg" alt="GASTRIVA" />
          </StaggerItem>
          <StaggerItem variants={{ hidden: { opacity: 0, y: 40, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
            <img src="/images/herbs.jpg" alt="GASTRIVA" />
          </StaggerItem>
        </Stagger>
      </section>

      {/* PHILOSOPHY */}
      <section className="section-pad wrap">
        <div style={{ position: 'relative' }}>
          <Stagger className="sec-head sec-head-center" staggerChildren={0.1}>
            <StaggerItem>
              <span className="eyebrow">The GASTRIVA Philosophy</span>
              <h2 className="h-section" style={{ marginTop: 16 }}>A Restaurant with a Story to Tell</h2>
              <p className="script" style={{ marginTop: 14, fontSize: 'clamp(40px, 3.4vw, 58px)' }}>a simple belief</p>
            </StaggerItem>
            <StaggerItem variants={up}>
              <p className="lead" style={{ maxWidth: 760, textAlign: 'center' }}>
                GASTRIVA was created around a simple belief: the best dining experiences bring people together. Inspired by the rich culinary heritage of the Mediterranean, we bring together fresh ingredients, thoughtful preparation, and a contemporary approach to hospitality.
              </p>
            </StaggerItem>
          </Stagger>
          <Reveal variants={up}>
            <p className="lead" style={{ maxWidth: 720, margin: '30px auto 0', textAlign: 'center' }}>
              Every plate reflects our commitment to quality, creativity, and the little details that turn a meal into something special.
            </p>
          </Reveal>
        </div>
      </section>

      {/* WHAT GUIDES US */}
      <section className="section-pad wrap">
        <Stagger className="sec-head" staggerChildren={0.1}>
          <StaggerItem>
            <span className="eyebrow">What Guides Us</span>
            <h2 className="h-section" style={{ marginTop: 16 }}>Our Philosophy</h2>
          </StaggerItem>
        </Stagger>
        <Stagger className="values-grid" staggerChildren={0.12}>
          {VALUES.map((v) => (
            <StaggerItem key={v.n} className="value-card" variants={up}>
              <span className="num">{v.n}</span>
              <h3>{v.t}</h3>
              <p>{v.p}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* MEET THE TEAM */}
      <section className="section-pad wrap">
        <Stagger className="sec-head" staggerChildren={0.1}>
          <StaggerItem>
            <span className="eyebrow">Meet Our Culinary Team</span>
            <h2 className="h-section" style={{ marginTop: 16 }}>Passion Behind Every Plate</h2>
            <p className="script" style={{ marginTop: 14, fontSize: 'clamp(40px, 3.4vw, 58px)' }}>the kitchen</p>
          </StaggerItem>
          <StaggerItem variants={{ hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } } }}>
            <p className="lead">
              Our kitchen is a place where creativity meets craftsmanship. Guided by seasonal ingredients and a respect for culinary traditions, our chefs create dishes that balance familiar flavors with unexpected details. From the first preparation to the final presentation, every element is thoughtfully considered.
            </p>
          </StaggerItem>
        </Stagger>
        <Stagger className="team-imgs" staggerChildren={0.12}>
          <StaggerItem variants={{ hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}>
            <div className="img-box"><img src="/images/plating.jpg" alt="Our culinary team" /></div>
          </StaggerItem>
          <StaggerItem variants={{ hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}>
            <div className="img-box"><img src="/images/flame.jpg" alt="Our culinary team" /></div>
          </StaggerItem>
          <StaggerItem variants={{ hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}>
            <div className="img-box"><img src="/images/seafood.jpg" alt="Our culinary team" /></div>
          </StaggerItem>
        </Stagger>
      </section>

      {/* EXPERIENCE */}
      <section className="section-pad wrap">
        <div className="exp-grid">
          <Reveal variants={{ hidden: { opacity: 0, y: 40, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
            <img src="/images/interior.jpg" alt="The GASTRIVA experience" />
          </Reveal>
          <Reveal>
            <span className="eyebrow">The GASTRIVA Experience</span>
            <h2 className="h-section" style={{ marginTop: 16 }}>An Atmosphere Made for Connection</h2>
            <p className="script" style={{ marginTop: 14, fontSize: 'clamp(40px, 3.4vw, 58px)' }}>be our guest</p>
            <p className="lead" style={{ marginTop: 24 }}>
              Warm lighting, considered interiors, attentive service, and a welcoming atmosphere create a setting where every guest can feel at home. Whether you are joining us for a quiet dinner or celebrating with friends, there is always a place for you at GASTRIVA.
            </p>
            <Link to="/reservation" className="btn btn-lime" style={{ marginTop: 30 }}>Come Be Part of Our Story</Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
