import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CloudSun,
  Droplets,
  ExternalLink,
  Github,
  MapPin,
  Users,
  Wind,
} from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { ProjectModal } from './ProjectModal';
import './Projects.css';

function WeatherPreview() {
  return (
    <div className="weather-preview" aria-hidden="true">
      <div className="weather-preview__top">
        <span className="weather-preview__pill">
          <MapPin size={12} /> Worldwide Search
        </span>
        <span className="weather-preview__units">°C / °F</span>
      </div>

      <div className="weather-preview__main">
        <div className="weather-preview__icon-wrap">
          <CloudSun size={38} />
        </div>
        <div>
          <span className="weather-preview__temp">Live API</span>
          <span className="weather-preview__caption">
            Open-Meteo Weather &amp; Geocoding
          </span>
        </div>
      </div>

      <div className="weather-preview__stats">
        <span>
          <Droplets size={12} /> Humidity
        </span>
        <span>
          <Wind size={12} /> Wind
        </span>
        <span>5-Day Forecast</span>
      </div>
    </div>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal className="projects__header-row">
          <div className="section-header projects__section-header">
            <p className="section-eyebrow">Featured Projects</p>
            <h2 className="section-title">
              Selected work across full-stack, AI, and frontend development.
            </h2>
            <p className="section-subtitle">
              Real projects sourced directly from my GitHub repositories. Select
              any card to inspect features, architecture notes, and screenshots.
            </p>
          </div>

          <div
            className="projects__filters"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`filter-pill ${
                  activeFilter === filter ? 'is-active' : ''
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="projects__grid">
          {filteredProjects.map((project, idx) => {
            const cover = project.screenshots?.[0];
            return (
              <Reveal
                key={project.id}
                delay={idx * 70}
                className={`project-card ${
                  project.featured && activeFilter === 'All' && idx === 0
                    ? 'project-card--featured'
                    : ''
                }`}
              >
                <div
                  className="project-card__media"
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  aria-label={`View details for ${project.title}`}
                >
                  {project.previewType === 'weather-ui' ? (
                    <WeatherPreview />
                  ) : cover ? (
                    <img
                      src={cover.src}
                      alt={cover.alt}
                      loading="lazy"
                      className="project-card__img"
                    />
                  ) : null}

                  <div className="project-card__media-overlay">
                    <span className="project-card__view-hint">
                      View Details <ArrowUpRight size={15} />
                    </span>
                  </div>

                  <div className="project-card__badges">
                    <span className="project-badge">{project.category}</span>
                    {project.isTeamProject && (
                      <span className="project-badge project-badge--team">
                        <Users size={12} aria-hidden="true" />
                        {project.teamLabel || 'Team Project'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="project-card__content">
                  <div className="project-card__title-row">
                    <h3 className="project-card__title">
                      <button
                        type="button"
                        className="project-card__title-btn"
                        onClick={() => setSelectedProject(project)}
                      >
                        {project.title}
                      </button>
                    </h3>
                  </div>

                  <p className="project-card__subtitle">{project.subtitle}</p>

                  <p className="project-card__desc">
                    {project.shortDescription}
                  </p>

                  <ul className="project-card__tags" aria-label="Technologies used">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <li key={tech} className="tech-tag">
                        {tech}
                      </li>
                    ))}
                    {project.techStack.length > 5 && (
                      <li className="tech-tag tech-tag--more">
                        +{project.techStack.length - 5}
                      </li>
                    )}
                  </ul>

                  <div className="project-card__actions">
                    <div className="project-card__links">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                          aria-label={`${project.title} GitHub repository`}
                        >
                          <Github size={15} aria-hidden="true" />
                          <span>Code</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm"
                          aria-label={`${project.title} live demo`}
                        >
                          <ExternalLink size={15} aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      className="project-card__details-btn"
                      onClick={() => setSelectedProject(project)}
                    >
                      Details
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
