import React from 'react';
import Section from '../components/Section';
import { experience, education } from '../data/content';
import './Timeline.css';

const TimelineItem = ({ data, isEducation = false }) => {
  return (
    <div className="timeline-item">
      <div className="timeline-dot"></div>
      <div className="timeline-content">
        <div className="timeline-header">
          <h3 className="timeline-title">{isEducation ? data.degree : data.role}</h3>
          <span className="timeline-date">{isEducation ? data.duration : data.year}</span>
        </div>
        <h4 className="timeline-subtitle">{isEducation ? data.institution : data.company}</h4>
        
        {isEducation ? (
          <p className="timeline-score">{data.score}</p>
        ) : (
          <>
            <p className="timeline-description">{data.description}</p>
            {data.technologies && (
              <div className="timeline-tech">
                {data.technologies.map(tech => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export const Experience = () => {
  return (
    <Section id="experience" title="Experience & Internships">
      <div className="timeline-container">
        {experience.map((item, idx) => (
          <TimelineItem key={idx} data={item} />
        ))}
      </div>
    </Section>
  );
};

export const Education = () => {
  return (
    <Section id="education" title="Education">
      <div className="timeline-container">
        {education.map((item, idx) => (
          <TimelineItem key={idx} data={item} isEducation={true} />
        ))}
      </div>
    </Section>
  );
};
