import React from 'react';
import { GraduationCap, Brain, Code, Workflow, Zap, Target, BookOpen, Layers, Award } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <GraduationCap size={24} color="#38BDF8" />,
      title: "CSE Undergraduate Student",
      desc: "Bachelor's student in Computer Science Engineering with a focus on AI systems and software architecture."
    },
    {
      icon: <Brain size={24} color="#A855F7" />,
      title: "GenAI & ML Specialist",
      desc: "Passionate about Machine Learning, Large Language Models (LLMs), RAG architectures, and Prompt Engineering."
    },
    {
      icon: <Workflow size={24} color="#06B6D4" />,
      title: "Automation Engineer",
      desc: "Architecting intelligent workflows using n8n, webhooks, REST APIs, and automated decision engines."
    },
    {
      icon: <Code size={24} color="#3B82F6" />,
      title: "Python & Django Developer",
      desc: "Crafting robust backends, microservices, and database models using Python, Django, Flask, MySQL, & MongoDB."
    }
  ];

  const bulletPoints = [
    "Bachelor's student in Computer Science Engineering",
    "Passionate about Artificial Intelligence",
    "Python & Django Developer",
    "Automation & Workflow Engineer (n8n)",
    "GenAI & LLM Enthusiast",
    "Machine Learning Practitioner",
    "Full Stack Software Developer",
    "Constant Learner & Innovator"
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        
        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-subtitle">
            <BookOpen size={16} /> Discovery
          </div>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3rem', alignItems: 'center' }} className="about-grid">
          
          {/* Left Column - Detailed Bio & Goal */}
          <div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '1.2rem', lineHeight: 1.3 }}>
              Transforming Complex Problems into <span className="gradient-text">Intelligent AI Solutions</span>
            </h3>

            <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              I am a Computer Science Engineering student with a deep passion for Artificial Intelligence, Python software development, and modern web engineering. I build scalable backends, deploy intelligent computer vision models, and create autonomous n8n workflows that save hours of manual effort.
            </p>

            {/* Goal Card Callout */}
            <div
              className="glass-card"
              style={{
                padding: '1.5rem 1.8rem',
                borderRadius: 'var(--radius-md)',
                borderLeft: '4px solid var(--accent-purple)',
                background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.08) 0%, rgba(56, 189, 248, 0.05) 100%)',
                marginBottom: '2rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.6rem' }}>
                <div style={{ padding: '0.4rem', borderRadius: '8px', background: 'var(--accent-purple)', color: '#FFF' }}>
                  <Target size={20} />
                </div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  MY MISSION & GOAL
                </h4>
              </div>
              <p style={{ fontSize: '1.02rem', fontWeight: 600, color: 'var(--accent-blue)', fontStyle: 'italic', lineHeight: 1.6 }}>
                "To build AI products that improve productivity through automation, LLMs, intelligent agents, and scalable software engineering."
              </p>
            </div>

            {/* Quick Bullets */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }} className="bullets-grid">
              {bulletPoints.map((point, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.92rem', color: 'var(--text-main)' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-blue)' }} />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - 2x2 Feature Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }} className="highlights-grid">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.8rem',
                  transition: 'all 0.3s ease'
                }}
              >
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {item.icon}
                </div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{item.title}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
          .highlights-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 640px) {
          .highlights-grid, .bullets-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
