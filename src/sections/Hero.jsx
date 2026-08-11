import React from 'react';
import { ArrowRight, Download, Terminal } from 'lucide-react';
import { personalInfo } from '../data/content';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="status-badge fade-in-up">
            <span className="status-dot"></span>
            Open to Opportunities
          </div>
          
          <h1 className="hero-title fade-in-up" style={{ animationDelay: '0.1s' }}>
            {personalInfo.name}
          </h1>
          
          <h2 className="hero-subtitle fade-in-up" style={{ animationDelay: '0.2s' }}>
            <Terminal size={24} className="terminal-icon" />
            {personalInfo.headline}
          </h2>
          
          <p className="hero-description fade-in-up" style={{ animationDelay: '0.3s' }}>
            {personalInfo.shortIntro}
          </p>
          
          <div className="hero-cta fade-in-up" style={{ animationDelay: '0.4s' }}>
            <a href="#projects" className="btn btn-primary">
              Explore My Work
              <ArrowRight size={18} />
            </a>
            <a href={`${import.meta.env.BASE_URL}assets/resume.pdf`} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              Download Resume
              <Download size={18} />
            </a>
          </div>
        </div>
        
        {/* Animated Technical Background Elements */}
        <div className="hero-visuals">
          <div className="circuit-board">
            <div className="node node-1"></div>
            <div className="node node-2"></div>
            <div className="node node-3"></div>
            <div className="trace trace-1"></div>
            <div className="trace trace-2"></div>
            <div className="trace trace-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
