import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Users,
  X,
} from 'lucide-react';
import './ProjectModal.css';

export function ProjectModal({ project, onClose }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [project]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const shots = project.screenshots ?? [];
  const currentShot = shots[activeSlide];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={20} />
        </button>

        {currentShot && (
          <div className="modal-media">
            <img
              src={currentShot.src}
              alt={currentShot.alt}
              className="modal-media__img"
            />
            {shots.length > 1 && (
              <div className="modal-media__tabs" role="tablist" aria-label="Project screenshots">
                {shots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeSlide}
                    className={`modal-media__tab ${
                      idx === activeSlide ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveSlide(idx)}
                  >
                    {shot.caption}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="modal-body">
          <div className="modal-meta">
            <span className="project-badge">{project.category}</span>
            {project.isTeamProject && (
              <span className="project-badge project-badge--team">
                <Users size={12} aria-hidden="true" />
                {project.teamLabel || 'Team Project'}
              </span>
            )}
          </div>

          <h3 id="project-modal-title" className="modal-title">
            {project.title}
          </h3>
          <p className="modal-subtitle">{project.subtitle}</p>
          <p className="modal-desc">{project.fullDescription}</p>

          <div className="modal-section">
            <h4 className="modal-section__title">Key Features</h4>
            <ul className="modal-features">
              {project.features.map((feature) => (
                <li key={feature}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h4 className="modal-section__title">Technology Stack</h4>
            <ul className="project-card__tags">
              {project.techStack.map((tech) => (
                <li key={tech} className="tech-tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-actions">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Github size={16} aria-hidden="true" />
                <span>View Source on GitHub</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <ExternalLink size={16} aria-hidden="true" />
                <span>Open Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
