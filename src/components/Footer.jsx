import React from 'react';
import { personalInfo } from '../data/content';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p className="copyright">
            &copy; {year} {personalInfo.name}. All rights reserved.
          </p>
          <p className="built-with">
            Designed & Built for the future of engineering.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
