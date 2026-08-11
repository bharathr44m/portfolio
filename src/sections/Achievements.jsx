import React from 'react';
import Section from '../components/Section';
import { Trophy, Award, Medal } from 'lucide-react';
import { achievements, certifications } from '../data/content';
import './Achievements.css';

const Achievements = () => {
  return (
    <Section id="achievements" title="Achievements & Certifications">
      <div className="achievements-container">
        <div className="achievements-col">
          <h3 className="sub-section-title">
            <Trophy size={20} className="icon-accent" />
            Key Achievements
          </h3>
          <ul className="achievement-list">
            {achievements.map((item, idx) => (
              <li key={idx} className="achievement-item">
                <span className="bullet"></span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="achievements-col">
          <h3 className="sub-section-title">
            <Award size={20} className="icon-accent" />
            Certifications
          </h3>
          <ul className="achievement-list">
            {certifications.map((item, idx) => (
              <li key={idx} className="achievement-item">
                <span className="bullet"></span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
};

export default Achievements;
