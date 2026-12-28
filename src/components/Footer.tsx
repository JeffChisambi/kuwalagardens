import { Link } from 'react-router-dom';
import { Reveal } from '../anim';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <Reveal>
            <div className="logo">
              <span className="logo-mark">G</span>
              <span className="logo-word">GASTRIVA</span>
            </div>
            <p className="footer-blurb">
              GASTRIVA celebrates the art of fine dining through thoughtful cuisine, exceptional ingredients, and meaningful hospitality.
            </p>
            <div className="socials">
              <a href="https://www.framer.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="https://www.framer.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 9h3V6h-3c-2 0-3 1-3 3v2H9v3h2v6h3v-6h2.5l.5-3H14V9z" />
                </svg>
              </a>
              <a href="https://www.framer.com" target="_blank" rel="noreferrer" aria-label="X">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.5 4h3l-7 8 8.2 10h-6.4l-5-6.2L8 22H5l7.4-8.5L4.6 4H11l4.5 5.6L17.5 4z" />
                </svg>
              </a>
            </div>
          </Reveal>

          <Reveal className="footer-col" delay={0.05}>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/journal">Journal</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </Reveal>

          <Reveal className="footer-col" delay={0.1}>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/reservation">Reservation</Link></li>
              <li><Link to="/reservation">Private Dining</Link></li>
              <li><Link to="/reservation">Opening Hours</Link></li>
              <li><Link to="/events">Upcoming Events</Link></li>
            </ul>
          </Reveal>

          <Reveal className="footer-col" delay={0.15}>
            <h4>Contact</h4>
            <ul>
              <li><a href={`mailto:hello@gastriva.example`}>hello@gastriva.example</a></li>
              <li><a href="tel:+13055550148">+1 (305) 555-0148</a></li>
              <li>18 Seabreeze Avenue, Miami Beach, FL</li>
              <li>33139, USA</li>
            </ul>
          </Reveal>
        </div>

        <div className="footer-giant">
          <span className="word">GASTRIVA</span>
          <span className="line" />
          <span className="script" style={{ fontSize: 'clamp(28px, 2.6vw, 46px)', alignSelf: 'flex-end' }}>
            est. 2026
          </span>
        </div>

        <div className="footer-bottom">
          <span className="copy">© 2026 GASTRIVA. All Rights Reserved.</span>
          <span className="script">Good Food. Great Company.</span>
        </div>
      </div>
    </footer>
  );
}
