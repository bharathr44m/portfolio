import React from 'react';
import Section from '../components/Section';
import { Code2, LayoutTemplate, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../components/Icons';
import { codingProfiles } from '../data/content';
import './CodingProfiles.css';

const CodingProfiles = () => {
  return (
    <Section id="coding-profiles" title="Coding Profiles">
      <div className="profiles-grid">
        
        {/* SkillRack */}
        <a href={codingProfiles.skillRack.url} target="_blank" rel="noopener noreferrer" className="profile-card">
          <div className="profile-icon">
            <LayoutTemplate size={32} />
          </div>
          <div className="profile-info">
            <h3>{codingProfiles.skillRack.name}</h3>
            <div className="profile-stats">
              <span><strong>{codingProfiles.skillRack.problems}</strong> Problems Solved</span>
              <span><strong>{codingProfiles.skillRack.certificates}</strong> Certificates</span>
              <span><strong>{codingProfiles.skillRack.badges}</strong> Badges</span>
              <span>Rank: <strong>{codingProfiles.skillRack.rank}</strong></span>
            </div>
          </div>
          <ExternalLink size={20} className="external-icon" />
        </a>

        {/* LeetCode */}
        <a href={codingProfiles.leetCode.url} target="_blank" rel="noopener noreferrer" className="profile-card">
          <div className="profile-icon leetcode">
            <Code2 size={32} />
          </div>
          <div className="profile-info">
            <h3>{codingProfiles.leetCode.name}</h3>
            <div className="profile-stats">
              <span><strong>{codingProfiles.leetCode.problems}</strong> Problems Solved</span>
            </div>
          </div>
          <ExternalLink size={20} className="external-icon" />
        </a>

        {/* GitHub */}
        <a href={codingProfiles.github.url} target="_blank" rel="noopener noreferrer" className="profile-card">
          <div className="profile-icon github">
            <GithubIcon size={32} />
          </div>
          <div className="profile-info">
            <h3>{codingProfiles.github.name}</h3>
            <div className="profile-stats">
              <span>View Repositories & Contributions</span>
            </div>
          </div>
          <ExternalLink size={20} className="external-icon" />
        </a>

      </div>
    </Section>
  );
};

export default CodingProfiles;
