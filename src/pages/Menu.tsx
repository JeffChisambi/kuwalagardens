import { Link } from 'react-router-dom';
import { Reveal, Stagger, StaggerItem, type Variants } from '../anim';
import { MENU } from '../data';

const EASE = [0.22, 1, 0.36, 1] as const;
const up: Variants = { hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };
const upX: Variants = { hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } } };

export default function Menu() {
  return (
    <div className="page">
      {/* HERO */}
      <section className="page-hero wrap">
        <div className="page-hero-split">
          <Reveal>
            <span className="eyebrow">Fresh Ingredients. Timeless Flavors.</span>
            <h1 className="h-display">Our Menu</h1>
            <p className="script" style={{ marginTop: 18, fontSize: 'clamp(40px, 3.4vw, 58px)' }}>made to be remembered</p>
            <p className="lead" style={{ marginTop: 22, maxWidth: 560 }}>
              A celebration of Mediterranean-inspired cuisine, featuring seasonal ingredients, thoughtfully crafted dishes, and flavors designed to be remembered.
            </p>
            <Link to="/reservation" className="btn btn-lime" style={{ marginTop: 32 }}>Reserve a Table</Link>
          </Reveal>
          <Reveal variants={{ hidden: { opacity: 0, y: 40, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
            <img className="page-hero-img" style={{ marginTop: 0 }} src="/images/seafood.jpg" alt="GASTRIVA menu" />
          </Reveal>
        </div>
      </section>

      {/* SECTIONS */}
      {MENU.map((sec) => (
        <section key={sec.idx} className="menu-section wrap">
          <Stagger className="menu-section-head" staggerChildren={0.1}>
            <StaggerItem>
              <span className="idx">{sec.idx}</span>
              <h2>{sec.title}</h2>
            </StaggerItem>
            <StaggerItem variants={upX}>
              <p>{sec.intro}</p>
            </StaggerItem>
          </Stagger>

          <div className="menu-section-grid">
            <Reveal variants={{ hidden: { opacity: 0, y: 40, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
              <img className="menu-section-img" src={sec.img} alt={sec.title} />
            </Reveal>

            <Stagger staggerChildren={0.08}>
              {sec.dishes.map((d) => (
                <StaggerItem key={d.name} className="dish" variants={up}>
                  <div className="dish-top">
                    <h3>{d.name}</h3>
                    {d.signature && <span className="sig">Signature</span>}
                    <span className="price">{d.price}</span>
                  </div>
                  <p>{d.desc}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      ))}

      {/* NOTE + BON APPÉTIT */}
      <section className="wrap">
        <Reveal>
          <p className="menu-note">
            Menu items, availability, and prices are subject to seasonal changes. Please inform our team of any allergies or dietary requirements.
          </p>
          <p className="script bonappetit">bon appétit</p>
        </Reveal>

        <Stagger className="menu-cta-imgs" staggerChildren={0.1}>
          <StaggerItem variants={{ hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } }}>
            <img src="/images/dining2.jpg" alt="GASTRIVA" />
          </StaggerItem>
          <StaggerItem variants={{ hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } }}>
            <img src="/images/med-evening.jpg" alt="GASTRIVA" />
          </StaggerItem>
        </Stagger>
      </section>

      {/* CTA */}
      <section className="section-pad wrap">
        <div style={{ textAlign: 'center', maxWidth: 860, marginInline: 'auto' }}>
          <Reveal>
            <span className="eyebrow">Something Delicious Is Waiting</span>
            <h2 className="h-section" style={{ marginTop: 16 }}>Explore the flavors of GASTRIVA and make your next visit one to remember.</h2>
            <div className="hero-btns" style={{ justifyContent: 'center', marginTop: 34 }}>
              <Link to="/reservation" className="btn btn-lime">Reserve Your Table</Link>
              <Link to="/contact" className="btn btn-outline">Contact Our Team</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
