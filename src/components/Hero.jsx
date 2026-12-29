import { ArrowRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import './Hero.css';

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__meta-row">
            <span className="hero__status">
              <span className="hero__status-dot" aria-hidden="true" />
              {PERSONAL_INFO.availability}
            </span>
            <span className="hero__location">
              <MapPin size={14} aria-hidden="true" />
              {PERSONAL_INFO.location}
            </span>
          </div>

          <p className="hero__greeting">
            Hi, I&apos;m {PERSONAL_INFO.firstName}{' '}
            <span className="hero__wave" aria-hidden="true">
              👋
            </span>
          </p>

          <h1 className="hero__title">{PERSONAL_INFO.heroHeadline}</h1>

          <p className="hero__role">{PERSONAL_INFO.role}</p>

          <p className="hero__intro">{PERSONAL_INFO.heroIntro}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              <span>View My Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.resumePath}
              download={PERSONAL_INFO.resumeFileName}
              className="btn btn-secondary"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero__socials">
            <span className="hero__socials-label">Connect</span>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <Github size={19} />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <Linkedin size={19} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}