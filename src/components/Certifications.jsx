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
      id: 'life-changers-internship',
      title: 'Web Development Internship Certificate',
      subTitle: 'Life Changers IND | Project: MEDICINE AI',
      issuer: 'Life Changers IND (Tirunelveli)',
      recipient: 'Mr. ANTRO PRATHIK SAM M',
      desc: '30-day intensive Web Development internship, working on project development and system analysis for MEDICINE AI with future technology integration. Awarded with performance exceeding expectations.',
      tags: ['Life Changers IND', 'Web Development', 'MEDICINE AI', 'Python', 'Full Stack', 'Tirunelveli'],
      color: '#38BDF8',
      hasCertificate: true,
      pdfUrl: '/certificates/life_changers_internship.pdf',
      imageUrl: '/certificates/life_changers_internship.png',
      downloadName: 'Antro_Prathik_Sam_Life_Changers_Internship_Certificate.pdf',
      date: '09 August 2025',
      duration: '30 Days',
      grade: 'Exceeded Expectations',
      regNo: 'MEDICINE AI',
      institution: 'Life Changers IND, Tirunelveli',
      centre: 'Reddiarpatti, Tirunelveli - 627007',
      remark: 'His performance exceeded expectations and he has completed the project successfully on time.',
      signatories: [
        'Mr. NARAYANAN M (Project Manager)',
        'MR. NOVA ALOYSIUS ELTON X (Admin)'
      ],
      contactWebsite: 'www.lifechangersind.com',
      contactEmail: 'Lifechangersind@gmail.com',
      contactPhone: '+91 9486042369',
      projects: ['MEDICINE AI (AI & Web Development Project)'],
      coverage: ['Web Development', 'MEDICINE AI Project', 'Python & Full Stack', 'System Analysis', 'Future Tech']
    },
    {
      id: 'codealpha-ai-internship',
      title: 'AI Virtual Internship & LOR',
      subTitle: 'CodeAlpha | Certificate of Completion & Letter of Recommendation',
      issuer: 'CodeAlpha (MSME Recognized)',
      recipient: 'Antro Prathik Sam M',
      desc: '1-month Artificial Intelligence Virtual Internship covering Computer Vision, Object Detection, NLP, and FAQ Chatbots. Earned Certificate of Completion and Letter of Recommendation (LOR).',
      tags: ['CodeAlpha', 'Artificial Intelligence', 'Machine Learning', 'Computer Vision', 'NLP', 'LOR Awarded', 'MSME Verified'],
      color: '#A855F7',
      hasCertificate: true,
      pdfUrl: '/certificates/codealpha_ai_certificate.pdf',
      imageUrl: '/certificates/codealpha_ai_certificate.png',
      lorPdfUrl: '/certificates/codealpha_lor.pdf',
      lorImageUrl: '/certificates/codealpha_lor.png',
      pages: [
        '/certificates/codealpha_ai_certificate.png',
        '/certificates/codealpha_lor.png'
      ],
      pageNames: [
        'Page 1: Certificate of Completion',
        'Page 2: Letter of Recommendation (LOR)'
      ],
      downloadName: 'Antro_Prathik_Sam_CodeAlpha_AI_Certificate.pdf',
      lorDownloadName: 'Antro_Prathik_Sam_CodeAlpha_LOR.pdf',
      date: '10th Nov 2025 to 10th Dec 2025',
      issueDate: '12th December 2025',
      duration: '1 Month Virtual Internship',
      grade: 'Exceeded Expectations & LOR Awarded',
      regNo: 'CA/SE1/5747',
      institution: 'CodeAlpha Software Development',
      centre: 'ONLINE / REMOTE',
      remark: 'Exhibited performance in this role, excellent analytical skills, and demonstrated a high level of productivity. Wholeheartedly recommended for future endeavors by Founder & CEO Swati Sri.',
      signatories: [
        'Swati Sri (Founder & CEO, CodeAlpha)'
      ],
      contactWebsite: 'www.codealpha.tech',
      contactEmail: 'services@codealpha.tech',
      contactPhone: '+91 9336576683',
      projects: ['Real-time Object Detection AI', 'Multilingual Language Translator', 'Interactive FAQ Chatbot'],
      coverage: ['Artificial Intelligence', 'Machine Learning Workflows', 'Computer Vision', 'Object Detection', 'NLP', 'Python Scripting', 'Conversational AI / Chatbots']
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
