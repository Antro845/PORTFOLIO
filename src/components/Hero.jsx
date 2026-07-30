import React, { useState, useEffect } from 'react';
import { Download, ArrowRight, Mail, Sparkles, Terminal, Bot, Cpu, Database, Code, CheckCircle2 } from 'lucide-react';

export default function Hero({ onOpenResumeModal }) {
  // Typing animation roles
  const roles = [
    'AI Engineer',
    'Python Developer',
    'GenAI Developer',
    'Automation Engineer',
    'Django Developer',
    'Machine Learning Enthusiast'
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const targetText = roles[currentRoleIndex];
    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && currentText === targetText) {
      typingSpeed = 1800; // Pause at full word
      const timeout = setTimeout(() => setIsDeleting(true), typingSpeed);
      return () => clearTimeout(timeout);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      typingSpeed = 300;
    }

    const timeout = setTimeout(() => {
      setCurrentText(
        isDeleting
          ? targetText.substring(0, currentText.length - 1)
          : targetText.substring(0, currentText.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentRoleIndex]);

  return (
    <section id="home" className="section" style={{ paddingTop: '8.5rem', minHeight: '92vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '3.5rem', alignItems: 'center' }} className="hero-grid">

          {/* Left Column - Intro Text */}
          <div>
            {/* Status Pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.45rem 1rem',
                borderRadius: '9999px',
                background: 'rgba(56, 189, 248, 0.1)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                color: 'var(--accent-blue)',
                fontSize: '0.85rem',
                fontWeight: 600,
                marginBottom: '1.5rem',
                backdropFilter: 'blur(8px)'
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#10B981',
                  boxShadow: '0 0 10px #10B981',
                  display: 'inline-block'
                }}
              />
              <span>Available for AI & Automation Engineering Roles</span>
            </div>

            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              Hi, I'm
            </h2>

            <h1
              style={{
                fontSize: '3.6rem',
                fontWeight: 900,
                letterSpacing: '-1.5px',
                lineHeight: 1.1,
                marginBottom: '1.2rem'
              }}
            >
              <span className="gradient-text">ANTRO PRATHIK SAM</span>
            </h1>

            {/* Dynamic Typing Title */}
            <div
              style={{
                fontSize: '1.6rem',
                fontWeight: 700,
                minHeight: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '1.5rem',
                color: 'var(--text-main)',
                fontFamily: "'Outfit', sans-serif"
              }}
            >
              <Terminal size={24} color="#A855F7" />
              <span>{currentText}</span>
              <span
                style={{
                  display: 'inline-block',
                  width: '3px',
                  height: '1.6rem',
                  backgroundColor: 'var(--accent-blue)',
                  animation: 'pulseGlow 1s infinite'
                }}
              />
            </div>

            {/* Tagline */}
            <p
              style={{
                fontSize: '1.1rem',
                color: 'var(--text-muted)',
                lineHeight: 1.7,
                maxWidth: '620px',
                marginBottom: '2.5rem'
              }}
            >
              Building AI-powered applications, intelligent automation workflows, and scalable software solutions that solve real-world problems.
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <button onClick={onOpenResumeModal} className="btn btn-primary btn-glow">
                <Download size={18} /> Download Resume
              </button>

              <a href="#projects" className="btn btn-secondary">
                View Projects <ArrowRight size={18} />
              </a>

              <a href="#contact" className="btn btn-secondary" style={{ padding: '0.85rem 1.4rem' }}>
                <Mail size={18} /> Contact Me
              </a>
            </div>

            {/* Micro Tech Tags */}
            <div style={{ marginTop: '2.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: 600 }}>CORE TECH:</span>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                {['Python', 'n8n', 'LLMs & RAG', 'Mistral AI', 'Django', 'YOLOv8', 'React'].map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '0.8rem',
                      fontFamily: "'Fira Code', monospace",
                      padding: '0.25rem 0.65rem',
                      borderRadius: '6px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-main)'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Animated Holographic Profile Graphic */}
          <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
            {/* Background Glow */}
            <div
              style={{
                position: 'absolute',
                width: '320px',
                height: '320px',
                background: 'radial-gradient(circle, rgba(56,189,248,0.3) 0%, rgba(168,85,247,0.2) 60%, transparent 100%)',
                filter: 'blur(50px)',
                borderRadius: '50%',
                zIndex: 0
              }}
            />

            {/* Profile Graphic Container */}
            <div
              className="glass-card float-slow"
              style={{
                width: '340px',
                height: '380px',
                padding: '1.8rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                position: 'relative',
                zIndex: 1,
                border: '1px solid rgba(56, 189, 248, 0.3)'
              }}
            >
              {/* Outer Orbit Ring */}
              <div
                style={{
                  position: 'relative',
                  width: '180px',
                  height: '180px',
                  marginBottom: '1.5rem'
                }}
              >
                {/* Dashed Orbit Ring */}
                <div
                  style={{
                    position: 'absolute',
                    inset: '-12px',
                    borderRadius: '50%',
                    border: '2px dashed rgba(56, 189, 248, 0.4)',
                    animation: 'rotateOrbit 20s linear infinite'
                  }}
                />

                {/* Inner Avatar Graphic */}
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
                    border: '3px solid #38BDF8',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 30px rgba(56, 189, 248, 0.4)',
                    overflow: 'hidden',
                    position: 'relative'
                  }}
                >
                  {/* High Tech Avatar Icon */}
                  <Bot
                    size={72}
                    color="#38BDF8"
                    style={{
                      filter: 'drop-shadow(0 0 10px rgba(56,189,248,0.6))',
                      marginTop: '-8px'
                    }}
                  />

                  {/* AI CORE Badge */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '10px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      background: 'var(--gradient-primary)',
                      padding: '0.15rem 0.65rem',
                      borderRadius: '10px',
                      fontSize: '0.65rem',
                      fontWeight: 800,
                      color: '#FFF',
                      letterSpacing: '1px',
                      whiteSpace: 'nowrap',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.4)'
                    }}
                  >
                    AI CORE
                  </div>
                </div>
              </div>

              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.3rem' }}>
                ANTRO PRATHIK SAM
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontFamily: "'Fira Code', monospace" }}>
                AI & Python Specialist
              </p>

              {/* Floating Stat Pill 1 */}
              <div
                style={{
                  position: 'absolute',
                  top: '-15px',
                  left: '-20px',
                  padding: '0.5rem 0.9rem',
                  borderRadius: '12px',
                  background: 'rgba(15, 23, 42, 0.9)',
                  border: '1px solid rgba(56, 189, 248, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  backdropFilter: 'blur(10px)'
                }}
              >
                <Cpu size={16} color="#A855F7" />
                <span>GenAI & RAG Specialist</span>
              </div>

              {/* Floating Stat Pill 2 */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '-15px',
                  right: '-15px',
                  padding: '0.5rem 0.9rem',
                  borderRadius: '12px',
                  background: 'rgba(15, 23, 42, 0.9)',
                  border: '1px solid rgba(168, 85, 247, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  backdropFilter: 'blur(10px)'
                }}
              >
                <CheckCircle2 size={16} color="#10B981" />
                <span>n8n Workflow Expert</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-grid p {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-grid .btn {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
