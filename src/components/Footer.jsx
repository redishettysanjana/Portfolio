import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="navbar__brand">
              <span className="navbar__monogram" aria-hidden="true">
                {PERSONAL_INFO.initials}
              </span>
              <span className="navbar__brand-text">
                {PERSONAL_INFO.fullName}
              </span>
            </a>
            <p className="footer__tagline">{PERSONAL_INFO.role}</p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="footer__link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer__socials">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="GitHub profile"
            >
              <Github size={18} />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={18} />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="icon-btn"
              aria-label="Scroll back to top"
              title="Back to top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {currentYear} {PERSONAL_INFO.fullName}. All rights reserved.
          </p>
          <p className="footer__built">Built with React &amp; Vite</p>
        </div>
      </div>
    </footer>
  );
}
