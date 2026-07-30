import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import ParticleBg from './components/ParticleBg';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Achievements from './components/Achievements';
import GitHubSection from './components/GitHubSection';
import ResumeSection from './components/ResumeSection';
import ResumeModal from './components/ResumeModal';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Handle Theme Switch
  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // Section Observer for Active Nav Highlight
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'certifications', 'education', 'resume', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Initial Futuristic Loading Screen */}
      {loading ? (
        <LoadingScreen onFinish={() => setLoading(false)} />
      ) : (
        <div style={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden' }}>
          {/* Animated Custom Follower Cursor */}
          <CustomCursor />

          {/* Interactive Particle Background Canvas */}
          <ParticleBg isDarkMode={isDarkMode} />

          {/* Sticky Navigation Header */}
          <Navbar
            isDarkMode={isDarkMode}
            toggleTheme={toggleTheme}
            activeSection={activeSection}
            onOpenResumeModal={() => setIsResumeModalOpen(true)}
          />

          {/* Main Portfolio Content */}
          <main>
            <Hero onOpenResumeModal={() => setIsResumeModalOpen(true)} />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Certifications />
            <Education />
            <Achievements />
            <GitHubSection />
            <ResumeSection onOpenResumeModal={() => setIsResumeModalOpen(true)} />
            <Contact />
          </main>

          {/* Footer */}
          <Footer />

          {/* Download ATS Resume Popup Modal */}
          <ResumeModal
            isOpen={isResumeModalOpen}
            onClose={() => setIsResumeModalOpen(false)}
          />
        </div>
      )}
    </>
  );
}
