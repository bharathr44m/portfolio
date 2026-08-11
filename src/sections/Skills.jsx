import React from 'react';
import Section from '../components/Section';
import { skills } from '../data/content';
import './Skills.css';

const Skills = () => {
  return (
    <Section id="skills" title="Technical Skills">
      <div className="skills-container">
        {Object.entries(skills).map(([category, items], idx) => (
          <div key={category} className="skill-category" style={{ animationDelay: `${idx * 0.1}s` }}>
            <h3 className="category-title">{category}</h3>
            <div className="skill-tags">
              {items.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
