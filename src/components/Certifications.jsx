import { BookOpen, Compass } from 'lucide-react';
import { LEARNING_FOCUS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import './Certifications.css';

export function Certifications() {
  return (
    <section id="learning" className="section">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-eyebrow">Continuous Learning</p>
          <h2 className="section-title">Current technical focus.</h2>
          <p className="section-subtitle">
            Areas I&apos;m actively deepening through coursework, practice, and
            hands-on projects.
          </p>
        </Reveal>

        <div className="learning__wrap">
          <h3 className="learning__col-title">
            <Compass size={18} aria-hidden="true" />
            <span>What I&apos;m Focusing On</span>
          </h3>

          <div className="focus-grid">
            {LEARNING_FOCUS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 65} className="focus-card">
                <div className="focus-card__icon" aria-hidden="true">
                  <BookOpen size={17} />
                </div>
                <div>
                  <h4 className="focus-card__title">{item.title}</h4>
                  <p className="focus-card__desc">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}