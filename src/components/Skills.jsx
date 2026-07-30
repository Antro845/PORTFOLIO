import React, { useState } from 'react';
import { Code2, Globe, Database, Bot, Workflow, Wrench, Users, Sparkles, CheckCircle } from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const skillCategories = [
    {
      id: 'Programming',
      name: 'Programming',
      icon: <Code2 size={18} />,
      skills: [
        { name: 'Python', level: 95, color: '#38BDF8' },
        { name: 'JavaScript', level: 85, color: '#F7DF1E' },
        { name: 'Java', level: 80, color: '#ED8B00' },
        { name: 'C', level: 75, color: '#A855F7' },
        { name: 'C++', level: 75, color: '#00599C' }
      ]
    },
    {
      id: 'AI',
      name: 'Artificial Intelligence',
      icon: <Bot size={18} />,
      skills: [
        { name: 'Prompt Engineering', level: 95, color: '#EC4899' },
        { name: 'Generative AI', level: 92, color: '#A855F7' },
        { name: 'OpenAI APIs', level: 92, color: '#10A37F' },
        { name: 'Mistral AI', level: 90, color: '#FF7000' },
        { name: 'LLMs', level: 90, color: '#38BDF8' },
        { name: 'Machine Learning', level: 88, color: '#3B82F6' },
        { name: 'RAG (Retrieval-Augmented)', level: 88, color: '#06B6D4' }
      ]
    },
    {
      id: 'Automation',
      name: 'Automation & APIs',
      icon: <Workflow size={18} />,
      skills: [
        { name: 'n8n', level: 92, color: '#FF6D5A' },
        { name: 'REST APIs', level: 92, color: '#38BDF8' },
        { name: 'Workflow Automation', level: 90, color: '#A855F7' }

      ]
    },
    {
      id: 'Web',
      name: 'Web Engineering',
      icon: <Globe size={18} />,
      skills: [
        { name: 'HTML5', level: 95, color: '#E34F26' },
        { name: 'CSS3', level: 90, color: '#1572B6' },
        { name: 'Django', level: 90, color: '#092E20' },
        { name: 'React.js', level: 85, color: '#61DAFB' },
        { name: 'Flask', level: 85, color: '#000000' },
        { name: 'Bootstrap', level: 85, color: '#7952B3' }
      ]
    },
    {
      id: 'Database',
      name: 'Databases',
      icon: <Database size={18} />,
      skills: [
        { name: 'MySQL', level: 85, color: '#4479A1' },
        { name: 'MongoDB', level: 95, color: '#47A248' }
      ]
    },
    {
      id: 'Tools',
      name: 'Tools & DevOps',
      icon: <Wrench size={18} />,
      skills: [
        { name: 'VS Code', level: 95, color: '#007ACC' },
        { name: 'GitHub', level: 92, color: '#181717' },
        { name: 'Git', level: 90, color: '#F05032' }


      ]
    }
  ];

  const softSkills = [
    'Problem Solving',
    'Leadership',
    'Communication',
    'Team Collaboration',
    'Critical Thinking'
  ];

  const filteredCategories = activeCategory === 'All'
    ? skillCategories
    : skillCategories.filter(cat => cat.id === activeCategory);

  return (
    <section id="skills" className="section">
      <div className="container">

        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-subtitle">
            <Sparkles size={16} /> Capabilities
          </div>
          <h2 className="section-title">
            Technical & Soft <span className="gradient-text">Skills</span>
          </h2>
        </div>

        {/* Filter Category Pills */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
          <button
            onClick={() => setActiveCategory('All')}
            className={`btn ${activeCategory === 'All' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`btn ${activeCategory === cat.id ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.8rem' }}>
          {filteredCategories.map((cat) => (
            <div key={cat.id} className="glass-card" style={{ padding: '1.8rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '1.5rem', paddingBottom: '0.8rem', borderBottom: '1px solid var(--border-subtle)' }}>
                <div style={{ padding: '0.5rem', borderRadius: '10px', background: 'rgba(56, 189, 248, 0.1)', color: 'var(--accent-blue)' }}>
                  {cat.icon}
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{cat.name}</h3>
              </div>

              {/* Progress Bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.9rem', fontWeight: 600 }}>
                      <span style={{ color: 'var(--text-main)' }}>{skill.name}</span>
                      <span style={{ color: 'var(--accent-blue)', fontFamily: "'Fira Code', monospace" }}>{skill.level}%</span>
                    </div>

                    <div
                      style={{
                        width: '100%',
                        height: '8px',
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        borderRadius: '9999px',
                        overflow: 'hidden'
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          width: `${skill.level}%`,
                          background: `linear-gradient(90deg, ${skill.color}, #A855F7)`,
                          borderRadius: '9999px',
                          transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)',
                          boxShadow: `0 0 10px ${skill.color}80`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills Section */}
        <div className="glass-card" style={{ marginTop: '2.5rem', padding: '2rem', textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', marginBottom: '1.2rem' }}>
            <Users size={22} color="#A855F7" />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Professional Soft Skills</h3>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            {softSkills.map((skill) => (
              <div
                key={skill}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.6rem 1.2rem',
                  borderRadius: '9999px',
                  background: 'rgba(168, 85, 247, 0.1)',
                  border: '1px solid rgba(168, 85, 247, 0.3)',
                  color: 'var(--text-main)',
                  fontWeight: 600,
                  fontSize: '0.9rem'
                }}
              >
                <CheckCircle size={16} color="#38BDF8" />
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
