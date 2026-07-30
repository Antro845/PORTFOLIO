import React, { useState } from 'react';
import { Award, ShieldCheck, Eye } from 'lucide-react';
import CertificateModal from './CertificateModal';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  const certs = [
    {
      id: 'csc-fullstack',
      title: 'Honours Diploma in Full Stack Development',
      subTitle: 'Honours Diploma in Full Stack Developer (HDFD)',
      issuer: 'CSC Computer Software College',
      desc: 'One-year intensive Honours Diploma covering C, C++, Java, Python, HTML5, CSS3, Bootstrap, Advanced JavaScript, React JS, MySQL, MongoDB, and Django. Placed in Overall Grade A (Excellent).',
      tags: ['CSC Academy', 'Full Stack', 'React JS', 'Django', 'Python', 'JavaScript', 'MongoDB', 'MySQL'],
      color: '#A855F7',
      hasCertificate: true,
      pdfUrl: '/certificates/hdfd_fullstack_certificate.pdf',
      imageUrl: '/certificates/hdfd_fullstack_certificate_page1.png',
      pages: [
        '/certificates/hdfd_fullstack_certificate_page1.png',
        '/certificates/hdfd_fullstack_certificate_page2.png'
      ],
      downloadName: 'Antro_Prathik_Sam_HDFD_FullStack_Certificate.pdf',
      date: '01-Jul-2024 to 01-Jul-2025',
      issueDate: '08-09-2025',
      duration: 'ONE YEAR',
      grade: 'Grade A (EXCELLENT)',
      regNo: '20200',
      institution: 'CSC Computer Software College',
      centre: 'PALAYAMKOTTAI',
      projects: ['E-COMMERCE WEBSITE', 'SCHOOL MANAGEMENT SYSTEM'],
      coverage: ['C Language', 'OOPS using C++', 'Sun Java', 'Python', 'HTML5 & CSS3', 'Bootstrap', 'Adv. JavaScript', 'React JS', 'MySQL', 'MongoDB', 'Django']
    },
    {
      id: 'ibm-ai-accelerator',
      title: '10-Week AI Skill Accelerator Program',
      subTitle: 'AI Skills Accelerator | 10-week (Earn 6 microcredentials!)',
      issuer: 'IBM SkillsBuild',
      desc: 'Completed an intensive online 10-week AI Skill accelerator program covering core artificial intelligence models, machine learning workflows, NLP, prompt engineering, and practical AI implementations.',
      tags: ['IBM SkillsBuild', 'AI Accelerator', 'Online Program', 'Machine Learning', 'Generative AI', '6 Microcredentials'],
      color: '#3B82F6',
      hasCertificate: true,
      pdfUrl: '/certificates/ibm_ai_skills_accelerator.pdf',
      imageUrl: '/certificates/ibm_ai_skills_accelerator.png',
      downloadName: 'Antro_Prathik_Sam_IBM_AI_Skills_Accelerator.pdf',
      date: '27 Jun 2026 (GMT)',
      duration: '10-Week Accelerator Program',
      planId: 'PLAN-EF2090D873F2',
      centre: 'ONLINE',
      institution: 'IBM SkillsBuild',
      grade: 'Verified Completion (6 Microcredentials)',
      systemOfRecord: 'Your Learning Builder - Plans system of record',
      coverage: ['AI Models & Fundamentals', 'Machine Learning Workflows', 'Generative AI', 'Natural Language Processing', 'Prompt Engineering', 'Earned 6 Microcredentials']
    },
    {
      id: 'adad-ai-ds',
      title: 'Artificial Intelligence & Data Science',
      subTitle: 'Advanced Diploma in Artificial Intelligence & Data Science (ADAD)',
      issuer: 'CSC Computer Software College',
      desc: 'Advanced Diploma covering Python, MySQL, MongoDB, NumPy, Pandas, Matplotlib, Scikit-Learn, TensorFlow & Keras, and Git. Placed in Overall Grade A (Excellent).',
      tags: ['AI', 'Data Science', 'Python', 'TensorFlow', 'Scikit-Learn', 'MongoDB', 'MySQL'],
      color: '#38BDF8',
      hasCertificate: true,
      pdfUrl: '/certificates/adad_certificate.pdf',
      imageUrl: '/certificates/adad_certificate.png',
      downloadName: 'Antro_Prathik_Sam_ADAD_Certificate.pdf',
      date: '02-Sep-2025 to 02-Jan-2026',
      issueDate: '29-Jan-2026',
      grade: 'Grade A (EXCELLENT)',
      regNo: '0371250022',
      institution: 'CSC Computer Software College',
      centre: 'PALAYAMKOTTAI',
      coverage: ['Python', 'MySQL', 'MongoDB', 'NumPy', 'Pandas', 'Matplotlib', 'Scikit-Learn', 'TensorFlow & Keras', 'Git']
    },
    {
      id: 'csc-python',
      title: 'Python Programming',
      subTitle: 'Core & Advanced Python Certificate',
      issuer: 'CSC Academy',
      desc: 'Advanced Python programming, object-oriented design, data structures, algorithm optimization, and backend scripting.',
      tags: ['Python', 'OOP', 'Data Structures', 'Backend'],
      color: '#06B6D4',
      hasCertificate: false
    }
  ];

  return (
    <section id="certifications" className="section">
      <div className="container">

        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-subtitle">
            <Award size={16} /> Credentials & Verification
          </div>
          <h2 className="section-title">
            Certifications & <span className="gradient-text">Honours</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.95rem' }}>
            Click on any credential to view official certificate documentation, transcripts, and verified details.
          </p>
        </div>

        {/* Certifications Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {certs.map((cert) => {
            const isClickable = cert.hasCertificate || cert.imageUrl;

            return (
              <div
                key={cert.id}
                className="glass-card interactive"
                onClick={() => {
                  if (isClickable) {
                    setSelectedCert(cert);
                  }
                }}
                style={{
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: isClickable ? 'pointer' : 'default',
                  position: 'relative',
                  border: isClickable ? `1px solid ${cert.color}50` : '1px solid var(--border-subtle)',
                  boxShadow: isClickable ? `0 4px 20px ${cert.color}15` : 'none',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                <div>
                  {/* Header Icon & Issuer */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
                    <div
                      style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '14px',
                        background: `rgba(56, 189, 248, 0.1)`,
                        border: `1px solid ${cert.color}40`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: `0 0 20px ${cert.color}30`
                      }}
                    >
                      <Award size={26} color={cert.color} />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: '#10B981', fontWeight: 600 }}>
                      <ShieldCheck size={16} /> Verified
                    </div>
                  </div>

                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.4rem', lineHeight: 1.3 }}>
                    {cert.title}
                  </h3>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: cert.color, marginBottom: '1rem', fontFamily: "'Fira Code', monospace" }}>
                    {cert.issuer}
                  </div>

                  <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                    {cert.desc}
                  </p>
                </div>

                <div>
                  {/* Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', marginBottom: isClickable ? '1.2rem' : '0' }}>
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '0.75rem',
                          fontFamily: "'Fira Code', monospace",
                          padding: '0.2rem 0.6rem',
                          borderRadius: '6px',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--text-main)'
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* View Certificate Action Button */}
                  {isClickable && (
                    <button
                      className="btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCert(cert);
                      }}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        padding: '0.65rem 1rem',
                        borderRadius: '10px',
                        background: `linear-gradient(135deg, ${cert.color}20 0%, ${cert.color}40 100%)`,
                        border: `1px solid ${cert.color}80`,
                        color: 'var(--text-main, #FFFFFF)',
                        fontWeight: 700,
                        fontSize: '0.88rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <Eye size={16} color={cert.color} /> View Official Certificate & Transcript
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Certificate Modal */}
      {selectedCert && (
        <CertificateModal
          cert={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </section>
  );
}
