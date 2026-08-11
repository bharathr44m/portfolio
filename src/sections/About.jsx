import React from 'react';
import Section from '../components/Section';
import './About.css';

const About = () => {
  return (
    <Section id="about" title="About Me">
      <div className="about-content">
        <div className="about-text">
          <p>
            I am an Electronics & Communication Engineering student passionate about VLSI and semiconductor circuit design, with a primary focus on Analog VLSI.
          </p>
          <p>
            My core interests include <strong>Analog Circuit Design</strong>, <strong>CMOS Circuit Design</strong>, <strong>Semiconductor Devices</strong>, <strong>Transistor-Level Design</strong>, and <strong>VLSI fundamentals</strong>. I am building strong foundations in circuit analysis, device physics, and IC design while developing practical skills with industry-standard VLSI tools.
          </p>
          <p>
            I also explore embedded systems and software as supporting skills, but my primary engineering direction is Analog VLSI and semiconductor design.
          </p>
        </div>
      </div>
    </Section>
  );
};

export default About;
