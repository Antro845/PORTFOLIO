import React, { useState } from 'react';
import { X, ExternalLink, Download, ShieldCheck, Award, Calendar, MapPin, BookOpen, ZoomIn, CheckCircle2, Layers, UserCheck, Globe, Star } from 'lucide-react';

export default function CertificateModal({ cert, onClose }) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [activePageIndex, setActivePageIndex] = useState(0);

  if (!cert) return null;

  const pages = cert.pages || (cert.imageUrl ? [cert.imageUrl] : ['/certificates/life_changers_internship.png']);
  const pdfUrl = cert.pdfUrl || '/certificates/life_changers_internship.pdf';
  const currentImgUrl = pages[activePageIndex] || pages[0];
  const downloadName = cert.downloadName || `${cert.title.replace(/[^a-zA-Z0-9]/g, '_')}_Certificate.pdf`;

  const coverageList = cert.coverage || cert.tags || ['AI', 'Machine Learning', 'Data Science'];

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
        aria-label="Close Certificate Modal"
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
          maxWidth: '920px',
          maxHeight: 'calc(92vh - 4rem)',
          overflowY: 'auto',
          padding: '2.2rem',
          borderRadius: 'var(--radius-lg, 16px)',
          border: `1px solid ${cert.color || 'var(--border-glow)'}60`,
          backgroundColor: 'var(--bg-secondary, #0F172A)',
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

        {/* Modal Header */}
        <div style={{ marginBottom: '1.2rem', paddingRight: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
            <span
              style={{
                fontSize: '0.78rem',
                fontFamily: "'Fira Code', monospace",
                padding: '0.25rem 0.75rem',
                borderRadius: '20px',
                background: `${cert.color || '#38BDF8'}20`,
                color: cert.color || '#38BDF8',
                border: `1px solid ${cert.color || '#38BDF8'}40`,
                fontWeight: 600
              }}
            >
              {cert.issuer || 'CSC Academy'}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: '#10B981', fontWeight: 600 }}>
              <ShieldCheck size={16} /> Verified Credential {cert.grade ? `(${cert.grade})` : ''}
            </div>
          </div>

          <h2 style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--text-main, #FFFFFF)', lineHeight: 1.3 }}>
            {cert.title}
          </h2>
          {cert.subTitle && (
            <p style={{ fontSize: '0.95rem', color: cert.color || '#38BDF8', fontWeight: 600, marginTop: '0.25rem' }}>
              {cert.subTitle}
            </p>
          )}
        </div>

        {/* Evaluation Remark banner if present */}
        {cert.remark && (
          <div
            style={{
              padding: '0.85rem 1.2rem',
              borderRadius: '10px',
              background: 'rgba(16, 185, 129, 0.08)',
              borderLeft: '4px solid #10B981',
              borderTop: '1px solid rgba(16, 185, 129, 0.2)',
              borderRight: '1px solid rgba(16, 185, 129, 0.2)',
              borderBottom: '1px solid rgba(16, 185, 129, 0.2)',
              fontSize: '0.9rem',
              color: 'var(--text-main, #E2E8F0)',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem'
            }}
          >
            <Star size={18} color="#10B981" style={{ flexShrink: 0 }} />
            <span><strong>Official Remark:</strong> "{cert.remark}"</span>
          </div>
        )}

        {/* Page Switcher Tabs if multiple pages exist */}
        {pages.length > 1 && (
          <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            {pages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActivePageIndex(idx)}
                style={{
                  padding: '0.45rem 1rem',
                  borderRadius: '8px',
                  border: activePageIndex === idx ? `1px solid ${cert.color || '#38BDF8'}` : '1px solid var(--border-subtle)',
                  background: activePageIndex === idx ? `${cert.color || '#38BDF8'}25` : 'rgba(255,255,255,0.04)',
                  color: activePageIndex === idx ? 'var(--text-main, #FFFFFF)' : 'var(--text-muted, #94A3B8)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  transition: 'all 0.2s ease'
                }}
              >
                <Layers size={14} color={activePageIndex === idx ? cert.color || '#38BDF8' : '#94A3B8'} />
                {cert.pageNames && cert.pageNames[idx]
                  ? cert.pageNames[idx]
                  : (idx === 0 ? 'Page 1: Certificate' : `Page ${idx + 1}: Official Document`)}
              </button>
            ))}
          </div>
        )}

        {/* Certificate Preview Image Container */}
        <div
          style={{
            position: 'relative',
            borderRadius: '12px',
            overflow: 'hidden',
            border: `1px solid ${cert.color || '#38BDF8'}40`,
            backgroundColor: '#070A12',
            marginBottom: '1.8rem',
            textAlign: 'center'
          }}
        >
          <img
            src={currentImgUrl}
            alt={`${cert.title} - Page ${activePageIndex + 1}`}
            style={{
              width: '100%',
              maxHeight: isZoomed ? 'none' : '540px',
              objectFit: 'contain',
              display: 'block',
              margin: '0 auto',
              transition: 'all 0.3s ease',
              cursor: isZoomed ? 'zoom-out' : 'zoom-in'
            }}
            onClick={() => setIsZoomed(!isZoomed)}
          />

          {/* Quick overlay controls */}
          <div
            style={{
              position: 'absolute',
              bottom: '12px',
              right: '12px',
              display: 'flex',
              gap: '0.5rem',
              background: 'rgba(7, 10, 18, 0.85)',
              padding: '6px 12px',
              borderRadius: '20px',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.1)'
            }}
          >
            <button
              onClick={() => setIsZoomed(!isZoomed)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#CBD5E1',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.8rem',
                fontWeight: 600
              }}
            >
              <ZoomIn size={14} /> {isZoomed ? 'Reset View' : 'Zoom Image'}
            </button>
          </div>
        </div>

        {/* Certificate Details Meta Info */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            padding: '1.2rem',
            borderRadius: '12px',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid var(--border-subtle, rgba(255,255,255,0.08))',
            marginBottom: '1.5rem'
          }}
        >
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted, #94A3B8)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
              <Calendar size={14} color={cert.color || '#38BDF8'} /> Issue Date & Duration
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main, #F1F5F9)' }}>
              {cert.date || '01-Jul-2024 to 01-Jul-2025'}
            </div>
            {cert.duration && <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Duration: {cert.duration}</div>}
          </div>

          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted, #94A3B8)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
              <Award size={14} color="#A855F7" /> {cert.planId ? 'Plan ID & Grade' : (cert.regNo ? 'Ref / Project & Grade' : 'Grade / Remarks')}
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#A855F7' }}>
              {cert.grade || 'Verified Completion'}
            </div>
            <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>
              {cert.planId ? `Plan ID: ${cert.planId}` : (cert.regNo ? `Ref: ${cert.regNo}` : '')}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted, #94A3B8)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
              <MapPin size={14} color="#10B981" /> Institution & Location
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main, #F1F5F9)' }}>
              {cert.centre || 'ONLINE'}
            </div>
            <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>{cert.institution || cert.issuer}</div>
          </div>

          {cert.recipient && (
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted, #94A3B8)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                <UserCheck size={14} color="#38BDF8" /> Certified Recipient
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main, #F1F5F9)' }}>
                {cert.recipient}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Web Development Intern</div>
            </div>
          )}
        </div>

        {/* Authorized Signatories & Contact block */}
        {(cert.signatories || cert.contactWebsite) && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1rem',
              padding: '1.2rem',
              borderRadius: '12px',
              background: 'rgba(56, 189, 248, 0.04)',
              border: '1px solid rgba(56, 189, 248, 0.15)',
              marginBottom: '1.5rem'
            }}
          >
            {cert.signatories && cert.signatories.length > 0 && (
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted, #94A3B8)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '6px' }}>
                  <ShieldCheck size={14} color="#10B981" /> Authorized Signatories
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#10B981', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {cert.signatories.map((sig, sIdx) => (
                    <div key={sIdx} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <CheckCircle2 size={13} color="#10B981" /> {sig}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {cert.contactWebsite && (
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted, #94A3B8)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '6px' }}>
                  <Globe size={14} color="#A855F7" /> Organization Details & Contact
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-main, #F1F5F9)', fontWeight: 600 }}>
                  <a
                    href={`https://${cert.contactWebsite.replace(/^https?:\/\//, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#A855F7', textDecoration: 'underline' }}
                  >
                    {cert.contactWebsite}
                  </a>
                  {cert.contactEmail && (
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted, #94A3B8)', marginTop: '3px' }}>
                      {cert.contactEmail} {cert.contactPhone ? `| ${cert.contactPhone}` : ''}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Projects Completed if present */}
        {cert.projects && cert.projects.length > 0 && (
          <div style={{ marginBottom: '1.5rem' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main, #F8FAFC)', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Award size={16} color="#A855F7" /> Verified Program Projects:
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {cert.projects.map((proj, pIdx) => (
                <span
                  key={pIdx}
                  style={{
                    fontSize: '0.82rem',
                    fontFamily: "'Fira Code', monospace",
                    padding: '0.35rem 0.85rem',
                    borderRadius: '8px',
                    background: 'rgba(168, 85, 247, 0.15)',
                    border: '1px solid rgba(168, 85, 247, 0.35)',
                    color: '#C084FC',
                    fontWeight: 600
                  }}
                >
                  Project: {proj}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Course Coverage Skills */}
        <div style={{ marginBottom: '1.8rem' }}>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main, #F8FAFC)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <BookOpen size={16} color={cert.color || '#38BDF8'} /> Covered Skills & Modules:
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {coverageList.map((tech) => (
              <span
                key={tech}
                style={{
                  fontSize: '0.82rem',
                  fontFamily: "'Fira Code', monospace",
                  padding: '0.3rem 0.8rem',
                  borderRadius: '8px',
                  background: `${cert.color || '#38BDF8'}15`,
                  border: `1px solid ${cert.color || '#38BDF8'}35`,
                  color: cert.color || '#38BDF8',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontWeight: 500
                }}
              >
                <CheckCircle2 size={13} color={cert.color || '#38BDF8'} /> {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'flex-end', paddingTop: '1.2rem', borderTop: '1px solid var(--border-subtle, rgba(255,255,255,0.08))' }}>
          <a
            href={activePageIndex === 1 && cert.lorPdfUrl ? cert.lorPdfUrl : pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.7rem 1.4rem',
              borderRadius: '10px',
              background: `linear-gradient(135deg, ${cert.color || '#38BDF8'} 0%, #3B82F6 100%)`,
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '0.9rem',
              textDecoration: 'none',
              boxShadow: `0 4px 15px ${cert.color || '#38BDF8'}40`,
              cursor: 'pointer'
            }}
          >
            <ExternalLink size={17} /> Open Official PDF {activePageIndex === 1 && cert.lorPdfUrl ? '(LOR)' : '(Certificate)'}
          </a>

          <a
            href={activePageIndex === 1 && cert.lorPdfUrl ? cert.lorPdfUrl : pdfUrl}
            download={activePageIndex === 1 && cert.lorDownloadName ? cert.lorDownloadName : downloadName}
            className="btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.7rem 1.4rem',
              borderRadius: '10px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid var(--border-subtle, rgba(255,255,255,0.15))',
              color: 'var(--text-main, #FFFFFF)',
              fontWeight: 600,
              fontSize: '0.9rem',
              textDecoration: 'none',
              cursor: 'pointer'
            }}
          >
            <Download size={17} /> Download PDF
          </a>
        </div>
      </div>
    </div>
  );
}

