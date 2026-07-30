import React, { useState, useEffect, useRef } from 'react';
import { FolderCheck, Bot, Cpu, GitCommit, Sparkles, Trophy } from 'lucide-react';

export default function Achievements() {
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    {
      id: 'projects',
      label: 'Projects Completed',
      target: 15,
      suffix: '+',
      icon: <FolderCheck size={30} color="#38BDF8" />,
      color: '#38BDF8'
    },
    {
      id: 'ai-projects',
      label: 'AI & GenAI Solutions',
      target: 8,
      suffix: '+',
      icon: <Bot size={30} color="#A855F7" />,
      color: '#A855F7'
    },
    {
      id: 'tech',
      label: 'Technologies Learned',
      target: 12,
      suffix: '+',
      icon: <Cpu size={30} color="#06B6D4" />,
      color: '#06B6D4'
    },
    {
      id: 'github',
      label: 'GitHub Contributions',
      target: 250,
      suffix: '+',
      icon: <GitCommit size={30} color="#10B981" />,
      color: '#10B981'
    }
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          stats.forEach((stat, index) => {
            const duration = 1500; // ms
            const steps = 40;
            const stepTime = duration / steps;
            const increment = stat.target / steps;
            let current = 0;

            const timer = setInterval(() => {
              current += increment;
              if (current >= stat.target) {
                current = stat.target;
                clearInterval(timer);
              }
              setCounts((prev) => {
                const next = [...prev];
                next[index] = Math.floor(current);
                return next;
              });
            }, stepTime);
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} id="achievements" className="section">
      <div className="container">
        
        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-subtitle">
            <Trophy size={16} /> Milestones
          </div>
          <h2 className="section-title">
            Key <span className="gradient-text">Achievements</span>
          </h2>
        </div>

        {/* Counter Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.8rem' }}>
          {stats.map((stat, idx) => (
            <div
              key={stat.id}
              className="glass-card"
              style={{
                padding: '2rem',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.8rem'
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '20px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: `1px solid ${stat.color}40`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 0 25px ${stat.color}25`
                }}
              >
                {stat.icon}
              </div>

              <div
                style={{
                  fontSize: '3rem',
                  fontWeight: 900,
                  fontFamily: "'Outfit', sans-serif",
                  color: 'var(--text-main)',
                  lineHeight: 1
                }}
              >
                {counts[idx]}
                <span style={{ color: stat.color }}>{stat.suffix}</span>
              </div>

              <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
