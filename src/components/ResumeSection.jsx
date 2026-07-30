import React from 'react';
import { FileText, Download, CheckCircle, Sparkles, Eye, ArrowUpRight } from 'lucide-react';

export default function ResumeSection({ onOpenResumeModal }) {
  return (
    <section id="resume" className="section">
      <div className="container">
        
        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-subtitle">
            <FileText size={16} /> Curriculum Vitae
          </div>
          <h2 className="section-title">
            ATS-Friendly <span className="gradient-text">Resume</span>
          </h2>
        </div>

        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div
            className="glass-card"
            style={{
              padding: '3rem',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}
          >
            {/* Header Icon */}
            <div
              style={{
                width: '70px',
                height: '70px',
                borderRadius: '24px',
                background: 'var(--gradient-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
                boxShadow: '0 0 30px rgba(56, 189, 248, 0.4)'
              }}
            >
              <FileText size={36} color="#FFFFFF" />
            </div>

            <h3 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '1rem' }}>
              Download Verified Resume
            </h3>

            {/* Resume Summary */}
            <p
              style={{
                fontSize: '1.08rem',
                color: 'var(--text-muted)',
                lineHeight: 1.8,
                maxWidth: '720px',
                marginBottom: '2rem'
              }}
            >
              "AI Engineer and Python Developer with hands-on experience building intelligent automation systems, Django applications, AI-powered web solutions, object detection models, resume screening workflows, and Generative AI applications. Passionate about leveraging Machine Learning, LLMs, and automation to solve real-world problems."
            </p>

            {/* Feature Bullets */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              {['ATS Scannable Format', 'PDF Download Ready', 'Recruiter Friendly', 'Full Project Details'].map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 600 }}>
                  <CheckCircle size={16} color="#10B981" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button onClick={onOpenResumeModal} className="btn btn-primary btn-glow" style={{ padding: '0.85rem 2rem', fontSize: '1rem' }}>
                <Eye size={20} /> View & Download ATS Resume
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
