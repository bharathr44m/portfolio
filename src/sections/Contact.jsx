import React from 'react';
import Section from '../components/Section';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/Icons';
import { personalInfo } from '../data/content';
import './Contact.css';

const Contact = () => {
  return (
    <Section id="contact" title="Get In Touch">
      <div className="contact-container">
        <div className="contact-card">
          <h3 className="contact-heading">Let's build something meaningful.</h3>
          <p className="contact-text">
            Interested in VLSI, embedded systems, AI/ML, or engineering projects? Feel free to connect. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="contact-links">
            <a href={`mailto:${personalInfo.contact.email}`} className="btn btn-primary contact-btn">
              <Mail size={20} />
              Say Hello
            </a>
          </div>
          
          <div className="social-links">
            <a href={personalInfo.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="social-link">
              <GithubIcon size={24} />
            </a>
            <a href={personalInfo.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-link">
              <LinkedinIcon size={24} />
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
