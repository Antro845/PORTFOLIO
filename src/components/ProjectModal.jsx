import React from 'react';
import { X, Github, CheckCircle2, Cpu, Layers } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const githubLink = project.githubUrl || 'https://github.com/Antro845?tab=repositories';

  return (
    <div
      className="modal-backdrop"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(7, 10, 18, 0.92)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        zIndex: 999999,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '5.5rem 1.5rem 2rem 1.5rem',
        overflowY: 'auto'
      }}
      onClick={onClose}
    >
      {/* Floating Always-Visible Fixed Close Button */}
      <button
        onClick={onClose}
        aria-label="Close Project Modal"
        style={{
          position: 'fixed',
          top: '1.25rem',
          right: '1.5rem',
          backgroundColor: 'rgba(15, 23, 42, 0.9)',
          border: '1.5px solid rgba(56, 189, 248, 0.5)',
          borderRadius: '50%',
          width: '44px',
          height: '44px',
          color: '#F8FAFC',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 1000000,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.6), 0 0 15px rgba(56, 189, 248, 0.3)',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.backgroundColor = '#EF4444';
          e.currentTarget.style.borderColor = '#EF4444';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.backgroundColor = 'rgba(15, 23, 42, 0.9)';
          e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.5)';
        }}
      >
        <X size={22} />
      </button>

      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '720px',
          maxHeight: 'calc(92vh - 4rem)',
          overflowY: 'auto',
          padding: '2.2rem',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-glow)',
          backgroundColor: 'var(--bg-secondary)',
          position: 'relative',
          boxShadow: '0 25px 60px rgba(0,0,0,0.8)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header Close Button */}
        <div
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 30,
            display: 'flex',
            justifyContent: 'flex-end',
            marginBottom: '-2.5rem',
            pointerEvents: 'none'
          }}
        >
          <button
            onClick={onClose}
            aria-label="Close Modal"
            style={{
              pointerEvents: 'auto',
              background: 'rgba(15, 23, 42, 0.85)',
              border: '1px solid var(--border-subtle, rgba(255,255,255,0.15))',
              borderRadius: '50%',
              width: '38px',
              height: '38px',
              color: 'var(--text-main, #F8FAFC)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
              transition: 'all 0.2s ease'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Category Badge */}
        <div style={{ display: 'inline-block', padding: '0.3rem 0.8rem', borderRadius: '6px', background: 'rgba(56, 189, 248, 0.1)', color: 'var(--accent-blue)', fontSize: '0.8rem', fontWeight: 600, fontFamily: "'Fira Code', monospace", marginBottom: '1rem' }}>
          {project.categoryLabel}
        </div>

        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.3, paddingRight: '2.5rem' }}>
          {project.title}
        </h2>

        <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.8rem' }}>
          {project.longDesc || project.description}
        </p>

        {/* Key Features */}
        {project.features && project.features.length > 0 && (
          <div style={{ marginBottom: '1.8rem' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Layers size={18} color="var(--accent-purple)" /> Key System Features:
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.8rem' }}>
              {project.features.map((feat, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '0.8rem 1rem',
                    borderRadius: '8px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem'
                  }}
                >
                  <CheckCircle2 size={16} color="var(--accent-green)" style={{ flexShrink: 0 }} />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Badges */}
        <div style={{ marginBottom: '2rem' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Cpu size={18} color="var(--accent-cyan)" /> Technologies & Libraries:
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {project.tech.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: '0.82rem',
                  fontFamily: "'Fira Code', monospace",
                  padding: '0.3rem 0.8rem',
                  borderRadius: '6px',
                  background: 'rgba(56, 189, 248, 0.1)',
                  border: '1px solid rgba(56, 189, 248, 0.2)',
                  color: 'var(--accent-blue)'
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Actions */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', paddingTop: '1.2rem', borderTop: '1px solid var(--border-subtle)' }}>
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-glow"
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%', padding: '0.85rem', fontSize: '0.95rem', fontWeight: 700 }}
          >
            <Github size={18} /> View Source Code on GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
