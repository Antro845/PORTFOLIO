import React from 'react';
import { Github, Star, GitFork, GitCommit, Code2, ExternalLink, Activity, Flame } from 'lucide-react';

export default function GitHubSection() {
  // Generate 52 weeks x 7 days contribution heat map grid
  const weeks = 48;
  const daysPerWeek = 7;
  const generateHeatmap = () => {
    const grid = [];
    for (let w = 0; w < weeks; w++) {
      const weekDays = [];
      for (let d = 0; d < daysPerWeek; d++) {
        // Random contribution intensity 0 to 4
        const rand = Math.random();
        let level = 0;
        if (rand > 0.4) level = 1;
        if (rand > 0.7) level = 2;
        if (rand > 0.88) level = 3;
        if (rand > 0.96) level = 4;
        weekDays.push(level);
      }
      grid.push(weekDays);
    }
    return grid;
  };

  const heatmapData = generateHeatmap();

  const getHeatmapColor = (level) => {
    switch (level) {
      case 1: return 'rgba(56, 189, 248, 0.3)';
      case 2: return 'rgba(56, 189, 248, 0.6)';
      case 3: return 'rgba(168, 85, 247, 0.8)';
      case 4: return '#A855F7';
      default: return 'rgba(255, 255, 255, 0.04)';
    }
  };

  const pinnedRepos = [
    {
      name: 'AI-Resume-Screening-n8n',
      desc: 'Automated AI candidate screening system powered by n8n workflows and Mistral LLM for document evaluation.',
      lang: 'Python',
      langColor: '#3572A5',
      stars: 18,
      forks: 5
    },
    {
      name: 'MedAI-Healthcare-Assistant',
      desc: 'Intelligent Django & MongoDB Atlas healthcare assistant providing medicine search and prompt queries.',
      lang: 'Python',
      langColor: '#3572A5',
      stars: 24,
      forks: 8
    },
    {
      name: 'AI-YOLOv8-Object-Detection',
      desc: 'Real-time object detection web application built with Flask backend, OpenCV stream processing, and YOLOv8.',
      lang: 'Python',
      langColor: '#3572A5',
      stars: 31,
      forks: 12
    },
    {
      name: 'E-Commerce-Fashion-Django',
      desc: 'Full-fledged fashion online store built with Django, MySQL, authentication, cart management, and admin UI.',
      lang: 'HTML / Python',
      langColor: '#e34c26',
      stars: 15,
      forks: 4
    }
  ];

  return (
    <section id="github" className="section">
      <div className="container">

        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-subtitle">
            <Github size={16} /> Open Source
          </div>
          <h2 className="section-title">
            GitHub <span className="gradient-text">Activity</span>
          </h2>
        </div>

        {/* Top GitHub Stats Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>

          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
            <div style={{ width: '50px', height: '50px', borderRadius: '14px', background: 'rgba(56, 189, 248, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <GitCommit size={26} color="#38BDF8" />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, fontFamily: "'Outfit', sans-serif" }}>250+</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Commits in Past Year</div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
            <div style={{ width: '50px', height: '50px', borderRadius: '14px', background: 'rgba(168, 85, 247, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Flame size={26} color="#A855F7" />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, fontFamily: "'Outfit', sans-serif" }}>18 Days</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Current Longest Streak</div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
            <div style={{ width: '50px', height: '50px', borderRadius: '14px', background: 'rgba(6, 182, 212, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Star size={26} color="#06B6D4" />
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, fontFamily: "'Outfit', sans-serif" }}>88+ Stars</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Across Repositories</div>
            </div>
          </div>

        </div>

        {/* Contribution Graph Visual Heatmap */}
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem', flexWrap: 'wrap', gap: '0.8rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '1.1rem', fontWeight: 700 }}>
              <Activity size={20} color="#38BDF8" />
              <span>Contribution Activity Heatmap</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <div key={lvl} style={{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: getHeatmapColor(lvl) }} />
              ))}
              <span>More</span>
            </div>
          </div>

          {/* Grid Container */}
          <div style={{ overflowX: 'auto', paddingBottom: '0.5rem' }}>
            <div style={{ display: 'flex', gap: '3px', minWidth: '700px' }}>
              {heatmapData.map((week, wIdx) => (
                <div key={wIdx} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  {week.map((lvl, dIdx) => (
                    <div
                      key={dIdx}
                      style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '3px',
                        backgroundColor: getHeatmapColor(lvl),
                        transition: 'transform 0.15s ease'
                      }}
                      title={`Contributions level: ${lvl}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pinned Repositories Grid */}
        <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Code2 size={22} color="#A855F7" /> Pinned Repositories
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {pinnedRepos.map((repo) => (
            <div key={repo.name} className="glass-card" style={{ padding: '1.8rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent-blue)' }}>
                    <Code2 size={18} /> {repo.name}
                  </div>
                  <a href={`https://github.com/Antro845?tab=repositories`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }}>
                    <ExternalLink size={16} />
                  </a>
                </div>

                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.2rem' }}>
                  {repo.desc}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', fontSize: '0.82rem', color: 'var(--text-dim)', fontFamily: "'Fira Code', monospace" }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: repo.langColor, display: 'inline-block' }} />
                  <span>{repo.lang}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Star size={14} color="#F59E0B" /> {repo.stars}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <GitFork size={14} /> {repo.forks}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
