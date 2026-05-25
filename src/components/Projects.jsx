import { useState } from 'react';
import { projects } from '../data/projects';
import './Projects.css';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? projects : projects.slice(0, 6);
  const titleRef = useScrollReveal();
  const gridRef  = useScrollReveal();

  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title reveal" ref={titleRef}>Projects</h2>
        <p className="section-subtitle">Autonomous systems, edge AI, and robotic platforms I&apos;ve built.</p>

        <div className="projects-grid reveal reveal-stagger" ref={gridRef}>
          {displayed.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {projects.length > 6 && (
          <div className="projects-more">
            <button className="btn btn-outline" onClick={() => setShowAll(v => !v)}>
              {showAll ? 'Show Less' : `Show All ${projects.length} Projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card ${project.featured ? 'featured' : ''}`}>
      <div className="project-media">
        {project.video ? (
          <video src={project.video} controls poster={project.image || undefined} />
        ) : project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            style={{ objectPosition: project.imagePosition || 'center center' }}
          />
        ) : (
          <div className="project-media-placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="40" height="40">
              <rect x="2" y="3" width="20" height="14" rx="2"/>
              <path d="M8 21h8M12 17v4"/>
            </svg>
            <span>Add image / video</span>
          </div>
        )}
        {project.featured && <span className="featured-badge">Featured</span>}
      </div>

      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        <div className="project-tags">
          {project.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>

        <div className="project-links">
          {project.github && project.github !== '#' && (
            <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.529 2.341 1.088 2.91.832.091-.647.35-1.088.636-1.339-2.22-.253-4.555-1.112-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.338 4.695-4.566 4.942.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .268.18.579.688.481C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2z"/>
              </svg>
              GitHub
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="project-link project-link-demo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
