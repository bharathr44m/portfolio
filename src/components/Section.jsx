import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Section = ({ id, title, children, className = '' }) => {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section id={id} className={`section ${className}`}>
      <div className="container">
        {title && <h2 className="section-title">{title}</h2>}
        <div
          ref={ref}
          className={`fade-in-up ${isVisible ? 'visible' : ''}`}
        >
          {children}
        </div>
      </div>
    </section>
  );
};

export default Section;
