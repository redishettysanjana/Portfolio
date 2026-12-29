import { FolderGit2, GraduationCap, Layers, Sparkles } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, PERSONAL_INFO } from '../data/portfolioData';
import { Reveal } from './Reveal';
import './About.css';

const ICON_MAP = {
  GraduationCap,
  FolderGit2,
  Layers,
  Sparkles,
};

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-eyebrow">About Me</p>
          <h2 className="section-title">
            Focused on clean code, practical solutions, and steady growth.
          </h2>
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__narrative" delay={60}>
            <p className="about__lead">{PERSONAL_INFO.aboutIntro}</p>
            <div className="about__paragraphs">
              {PERSONAL_INFO.aboutDetails.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>
            <div className="about__meta-card">
              <div>
                <span className="about__meta-label">Institution</span>
                <p className="about__meta-value">{PERSONAL_INFO.college}</p>
              </div>
              <div>
                <span className="about__meta-label">Location</span>
                <p className="about__meta-value">{PERSONAL_INFO.location}</p>
              </div>
            </div>
          </Reveal>

          <div className="about__highlights">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] ?? Sparkles;
              return (
                <Reveal key={item.id} delay={100 + idx * 70} className="highlight-card">
                  <div className="highlight-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div className="highlight-card__body">
                    <span className="highlight-card__value">{item.value}</span>
                    <h3 className="highlight-card__label">{item.label}</h3>
                    <p className="highlight-card__desc">{item.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}