import React from 'react';
import Section from '../components/Section';
import { ExternalLink, Star } from 'lucide-react';
import { GithubIcon } from '../components/Icons';
import { projects } from '../data/content';
import './Projects.css';

const ProjectCard = ({ project }) => {
  return (
    <div className={`project-card ${project.featured ? 'featured' : ''}`}>
      {project.featured && (
        <div className="featured-badge">
          <Star size={14} fill="currentColor" /> Featured Project
        </div>
      )}
      
      <div className="project-header">
        <h3 className="project-title">{project.title}</h3>
        <span className="project-year">{project.year}</span>
      </div>
      
      <div className="project-content">
        <p className="project-description">{project.description}</p>
        
        {project.features && (
          <div className="project-features">
            <strong>Key Features:</strong>
            <ul>
              {project.features.slice(0, 4).map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
          </div>
        )}
        
        {project.achievements && (
          <div className="project-achievement">
            🏆 {project.achievements}
          </div>
        )}
      </div>
      
      <div className="project-footer">
        <div className="project-tech">
          {project.technologies.slice(0, 5).map((tech) => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
          {project.technologies.length > 5 && (
            <span className="tech-tag">+{project.technologies.length - 5}</span>
          )}
        </div>
        
        <div className="project-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository" className="project-link">
              <GithubIcon size={20} />
            </a>
          )}
          {project.demo && project.demo !== '#' && project.demo !== '' && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label="Live Demo" className="project-link">
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <Section id="projects" title="Featured Projects">
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
};

export default Projects;
