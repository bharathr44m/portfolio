import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import { Experience, Education } from './sections/Timeline';
import Achievements from './sections/Achievements';
import CodingProfiles from './sections/CodingProfiles';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <>
      <div className="bg-pattern"></div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
        <CodingProfiles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
