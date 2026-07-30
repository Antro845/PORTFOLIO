import React from 'react';
import { GraduationCap, Calendar, BookOpen, CheckCircle2, Sparkles, Award } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        
        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-subtitle">
            <GraduationCap size={16} /> Academics
          </div>
          <h2 className="section-title">
            Education <span className="gradient-text">Background</span>
          </h2>
        </div>

        <div style={{ maxWidth: '850px', margin: '0 auto' }}>
          <div
            className="glass-card"
            style={{
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              borderLeft: '5px solid var(--accent-blue)',
              background: 'linear-gradient(135deg, rgba(56,189,248,0.05) 0%, rgba(168,85,247,0.05) 100%)'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '16px',
                    background: 'var(--gradient-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 25px rgba(56, 189, 248, 0.4)'
                  }}
                >
                  <GraduationCap size={32} color="#FFFFFF" />
                </div>
                <div>
                  <span
                    style={{
                      fontSize: '0.8rem',
                      fontFamily: "'Fira Code', monospace",
                      padding: '0.25rem 0.75rem',
                      borderRadius: '9999px',
                      background: 'rgba(56, 189, 248, 0.15)',
                      color: 'var(--accent-blue)',
                      border: '1px solid rgba(56, 189, 248, 0.3)',
                      fontWeight: 700,
                      display: 'inline-block',
                      marginBottom: '0.4rem'
                    }}
                  >
                    Undergraduate Program
                  </span>
                  <h3 style={{ fontSize: '1.7rem', fontWeight: 900, color: 'var(--text-main)', lineHeight: 1.2 }}>
                    Bachelor's Degree in Computer Science Engineering
                  </h3>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.4rem 1rem',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: 'var(--text-muted)'
                }}
              >
                <Calendar size={16} color="#A855F7" />
                <span>Current Undergraduate Student</span>
              </div>
            </div>

            <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
              Pursuing rigorous coursework and practical engineering projects in Artificial Intelligence, Software Engineering, Database Systems, Computer Networks, Data Structures & Algorithms, and Machine Learning.
            </p>

            {/* Academic Focus Pillars */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
              {[
                'Artificial Intelligence & ML',
                'Data Structures & Algorithms',
                'Web & Backend Architecture',
                'Database Management Systems'
              ].map((course, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 600 }}>
                  <CheckCircle2 size={16} color="#38BDF8" />
                  <span>{course}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
