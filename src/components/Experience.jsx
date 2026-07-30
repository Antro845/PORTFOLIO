import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle, Code, Layers, Sparkles } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      company: 'CodeAlpha',
      role: 'AI Virtual Intern',
      period: '1 Month Virtual Internship',
      location: 'Remote',
      description: 'Engineered computer vision and natural language processing solutions during a 1-month virtual AI internship.',
      skills: [
        'AI',
        'Machine Learning',
        'Computer Vision',
        'Object Detection',
        'NLP',
        'Python',
        'Chatbots'
      ],
      highlights: [
        'Developed an Object Detection AI model utilizing computer vision for real-time item recognition.',
        'Built a Language Translator AI capable of seamless multilingual text translation.',
        'Designed and trained an interactive FAQ Chatbot to handle automated natural language queries.'
      ]
    },
    {
      company: 'Life Changers Pvt Ltd',
      role: 'Python Full Stack Development Intern',
      period: 'Internship',
      location: 'Hybrid',
      description: 'Worked on full-stack Python web development projects, building backend RESTful services, designing relational database schemas, and crafting responsive frontend user interfaces.',
      skills: [
        'Django',
        'Python',
        'Web Development',
        'Database Design',
        'REST APIs',
        'Frontend Development'
      ],
      highlights: [
        'Developed full-stack web applications using Python and Django framework.',
        'Designed normalized relational database schemas and optimized SQL queries.',
        'Built secure REST APIs for seamless frontend-backend data integration.',
        'Collaborated on responsive frontend interfaces using HTML, CSS, and JavaScript.'
      ]
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        
        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-subtitle">
            <Briefcase size={16} /> Career
          </div>
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        {/* Timeline Container */}
        <div style={{ maxWidth: '850px', margin: '0 auto', position: 'relative' }}>
          
          {/* Vertical Glowing Timeline Line */}
          <div
            style={{
              position: 'absolute',
              top: '20px',
              bottom: '20px',
              left: '28px',
              width: '3px',
              background: 'linear-gradient(180deg, #38BDF8 0%, #A855F7 100%)',
              borderRadius: '2px',
              boxShadow: '0 0 12px rgba(56, 189, 248, 0.5)'
            }}
            className="timeline-line"
          />

          {experiences.map((exp, idx) => (
            <div key={idx} style={{ position: 'relative', paddingLeft: '4.5rem', marginBottom: '2rem' }} className="timeline-item">
              
              {/* Timeline Marker Node */}
              <div
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '20px',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'var(--gradient-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 20px rgba(56, 189, 248, 0.6)',
                  zIndex: 2
                }}
              >
                <Briefcase size={18} color="#FFFFFF" />
              </div>

              {/* Glass Card */}
              <div className="glass-card" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.2rem' }}>
                  <div>
                    <span
                      style={{
                        fontSize: '0.8rem',
                        fontFamily: "'Fira Code', monospace",
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        background: 'rgba(168, 85, 247, 0.15)',
                        color: 'var(--accent-purple)',
                        border: '1px solid rgba(168, 85, 247, 0.3)',
                        fontWeight: 700,
                        display: 'inline-block',
                        marginBottom: '0.6rem'
                      }}
                    >
                      {exp.period}
                    </span>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
                      {exp.role}
                    </h3>
                    <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent-blue)', marginTop: '0.2rem' }}>
                      {exp.company}
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  {exp.description}
                </p>

                {/* Key Accomplishments Bullets */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '1.8rem' }}>
                  {exp.highlights.map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', fontSize: '0.95rem' }}>
                      <CheckCircle size={18} color="#10B981" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <span style={{ color: 'var(--text-main)' }}>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Tags */}
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.6rem' }}>
                    Technologies & Skills
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        style={{
                          fontSize: '0.82rem',
                          fontFamily: "'Fira Code', monospace",
                          padding: '0.3rem 0.75rem',
                          borderRadius: '6px',
                          background: 'rgba(56, 189, 248, 0.1)',
                          border: '1px solid rgba(56, 189, 248, 0.25)',
                          color: 'var(--text-main)',
                          fontWeight: 600
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          ))}

        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .timeline-line {
            left: 14px !important;
          }
          .timeline-item {
            padding-left: 2.8rem !important;
          }
          .timeline-item > div:first-child {
            left: 0px !important;
            width: 30px !important;
            height: 30px !important;
          }
        }
      `}</style>
    </section>
  );
}
