import {
  Cpu,
  Database,
  MonitorSmartphone,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Reveal } from './Reveal';
import './Skills.css';

const ICON_MAP = {
  MonitorSmartphone,
  Server,
  Database,
  Wrench,
  Cpu,
};

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-eyebrow">Technical Skills</p>
          <h2 className="section-title">
            Tools &amp; fundamentals I build with.
          </h2>
          <p className="section-subtitle">
            A balanced foundation across frontend development, Python backends,
            relational databases, and core computer science subjects.
          </p>
        </Reveal>

        <div className="skills__grid">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] ?? Cpu;
            const isWide = category.id === 'fundamentals';
            return (
              <Reveal
                key={category.id}
                delay={idx * 65}
                className={`skill-card ${isWide ? 'skill-card--wide' : ''}`}
              >
                <div className="skill-card__header">
                  <div className="skill-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="skill-card__title">{category.title}</h3>
                    <p className="skill-card__desc">{category.description}</p>
                  </div>
                </div>

                <ul className="skill-card__list">
                  {category.skills.map((skill) => (
                    <li key={skill} className="skill-chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
