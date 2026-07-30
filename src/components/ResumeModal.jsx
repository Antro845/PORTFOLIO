import React from 'react';
import { X, Printer, FileText } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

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
        aria-label="Close Resume Modal"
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
        className="glass-card print-area"
        style={{
          width: '100%',
          maxWidth: '840px',
          maxHeight: 'calc(92vh - 4rem)',
          overflowY: 'auto',
          padding: '2.5rem',
          borderRadius: 'var(--radius-lg)',
          backgroundColor: '#FFFFFF',
          color: '#0F172A',
          boxShadow: '0 25px 60px rgba(0,0,0,0.8)',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Controls (Hidden when printing) */}
        <div
          className="no-print"
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 30,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid #E2E8F0',
            backgroundColor: '#FFFFFF',
            paddingTop: '0.5rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#0F172A', fontWeight: 800, fontSize: '1.2rem' }}>
            <FileText size={22} color="#0284C7" /> ATS-Optimized Resume Preview
          </div>
          <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
            <button onClick={handlePrint} className="btn btn-primary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}>
              <Printer size={16} /> Print / Save as PDF
            </button>
            <button
              onClick={onClose}
              aria-label="Close Resume Modal"
              style={{
                background: '#F1F5F9',
                border: '1px solid #CBD5E1',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                color: '#475569',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Resume Body Content */}
        <div>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '2px solid #0284C7' }}>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#0F172A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.4rem' }}>
              ANTRO PRATHIK SAM M
            </h1>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0284C7', marginBottom: '0.8rem' }}>
              AI Engineer & Full Stack Developer
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1.2rem', fontSize: '0.88rem', color: '#475569', fontWeight: 500 }}>
              <span>📍 India</span>
              <span>✉️ antrosam16@gmail.com</span>
              <span>🔗 linkedin.com/in/antro-prathik-sam-m-07028b2a5</span>
              <span>💻 github.com/Antro845</span>
            </div>
          </div>

          {/* Professional Summary */}
          <div style={{ marginBottom: '1.8rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0284C7', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.6rem', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.3rem' }}>
              Professional Summary
            </h2>
            <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: '#334155' }}>
              Results-driven AI Engineer & Full Stack Developer specializing in AI model deployment, autonomous agent development, workflow automation (n8n, LangChain, Python), and full stack web architectures. Proven track record in building intelligent web applications, integrating complex APIs, and engineering scalable data pipelines.
            </p>
          </div>

          {/* Core Technical Skills */}
          <div style={{ marginBottom: '1.8rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0284C7', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.6rem', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.3rem' }}>
              Technical Skills
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem', fontSize: '0.9rem', color: '#334155' }}>
              <div><strong>Artificial Intelligence & ML:</strong> TensorFlow, Keras, Scikit-Learn, PyTorch, LangChain, OpenCV, NLP</div>
              <div><strong>Programming Languages:</strong> Python, JavaScript (ES6+), C, C++, Java, SQL</div>
              <div><strong>Full Stack Web Tech:</strong> React JS, Node.js, Express, HTML5, CSS3, Bootstrap, Django</div>
              <div><strong>Databases & Cloud:</strong> MongoDB, MySQL, PostgreSQL, Git, Docker, Cloud Platforms</div>
              <div><strong>Workflow & Automation:</strong> n8n Automation, REST APIs, Web Scraping, Microservices</div>
            </div>
          </div>

          {/* Key Projects */}
          <div style={{ marginBottom: '1.8rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0284C7', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.8rem', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.3rem' }}>
              Featured Projects
            </h2>

            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: '#0F172A', fontSize: '0.95rem' }}>
                <span>Autonomous AI Agent & Workflow Platform</span>
                <span>2025 – Present</span>
              </div>
              <p style={{ fontSize: '0.88rem', color: '#475569', margin: '0.3rem 0', lineHeight: 1.5 }}>
                Engineered automated AI agent pipelines with n8n and LangChain for real-time task orchestration, automated customer responses, and intelligent document indexing.
              </p>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: '#0F172A', fontSize: '0.95rem' }}>
                <span>Full Stack E-Commerce & Management Platform</span>
                <span>2024 – 2025</span>
              </div>
              <p style={{ fontSize: '0.88rem', color: '#475569', margin: '0.3rem 0', lineHeight: 1.5 }}>
                Architected full-stack enterprise web platforms using React, Django, and MongoDB featuring automated inventory tracking, secure authentication, and payment gateway integration.
              </p>
            </div>
          </div>

          {/* Education & Credentials */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0284C7', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.8rem', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.3rem' }}>
              Education & Certifications
            </h2>

            <div style={{ marginBottom: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: '#0F172A', fontSize: '0.92rem' }}>
                <span>Advanced Diploma in Artificial Intelligence & Data Science (ADAD) - Grade A</span>
                <span>Jan 2026</span>
              </div>
              <div style={{ fontSize: '0.85rem', color: '#64748B' }}>CSC Computer Software College</div>
            </div>

            <div style={{ marginBottom: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: '#0F172A', fontSize: '0.92rem' }}>
                <span>Honours Diploma in Full Stack Developer (HDFD) - Grade A</span>
                <span>Jul 2025</span>
              </div>
              <div style={{ fontSize: '0.85rem', color: '#64748B' }}>CSC Computer Software College</div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: '#0F172A', fontSize: '0.92rem' }}>
                <span>10-Week AI Skill Accelerator Certificate</span>
                <span>Jun 2026</span>
              </div>
              <div style={{ fontSize: '0.85rem', color: '#64748B' }}>IBM SkillsBuild</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
