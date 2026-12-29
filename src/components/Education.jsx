import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { Reveal } from './Reveal';
import './Education.css';

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-eyebrow">Education</p>
          <h2 className="section-title">Academic background.</h2>
          <p className="section-subtitle">
            Building a strong engineering foundation in computer science.
          </p>
        </Reveal>

        <div className="timeline">
          {EDUCATION.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 80}
              className={`timeline__item ${
                item.isPlaceholder ? 'timeline__item--placeholder' : ''
              }`}
            >
              <div className="timeline__marker" aria-hidden="true">
                <GraduationCap size={18} />
              </div>

              <article className="timeline__card">
                <div className="timeline__top">
                  <div>
                    <h3 className="timeline__degree">{item.degree}</h3>
                    <p
                      className={`timeline__institution ${
                        item.isPlaceholder ? 'is-placeholder' : ''
                      }`}
                    >
                      {item.institution}
                    </p>
                  </div>

                  <span
                    className={`timeline__score ${
                      item.isPlaceholder ? 'is-placeholder' : ''
                    }`}
                  >
                    <Award size={14} aria-hidden="true" />
                    {item.score}
                  </span>
                </div>

                <div className="timeline__meta">
                  <span className={item.isPlaceholder ? 'is-placeholder' : ''}>
                    <Calendar size={14} aria-hidden="true" />
                    {item.period}
                  </span>
                  {item.location && (
                    <span>
                      <MapPin size={14} aria-hidden="true" />
                      {item.location}
                    </span>
                  )}
                </div>

                {item.highlights?.length > 0 && (
                  <ul className="timeline__highlights">
                    {item.highlights.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                )}

                {item.isPlaceholder && (
                  <p className="timeline__note">
                    Editable placeholder — add institution details and score
                    when ready.
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
