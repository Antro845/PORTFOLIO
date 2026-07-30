import React from 'react';
import { ArrowUp, Heart, Code2, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-subtle)',
        backgroundColor: 'var(--bg-secondary)',
        padding: '3rem 0 2rem 0',
        position: 'relative',
        zIndex: 2
      }}
    >
      <div className="container">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.5rem' }}>

          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '1.4rem', fontWeight: 800 }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'var(--gradient-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Code2 size={20} color="#FFFFFF" />
            </div>
            <span>ANTRO PRATHIK SAM</span>
          </div>

          {/* Tagline */}
          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', maxWidth: '500px' }}>
            Building AI-powered applications, intelligent automation workflows, and scalable software solutions.
          </p>

          {/* Social Icons */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a
              href="https://github.com/Antro845?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease'
              }}
            >
              <Github size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/antro-prathik-sam-m-07028b2a5"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease'
              }}
            >
              <Linkedin size={20} />
            </a>

            <a
              href="mailto:antrosam16@gmail.com"
              aria-label="Send Email"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease'
              }}
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Copyright Notice */}
          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <div>
              © 2026 <strong>ANTRO PRATHIK SAM</strong>. All rights reserved.
            </div>


            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="btn btn-secondary"
              style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem' }}
            >
              <ArrowUp size={16} /> Back To Top
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
