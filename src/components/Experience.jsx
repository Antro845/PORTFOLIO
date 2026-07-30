import React, { useState } from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle, Code, Layers, Sparkles, Eye, ShieldCheck, Award } from 'lucide-react';
import CertificateModal from './CertificateModal';

export default function Experience() {
  const [selectedCert, setSelectedCert] = useState(null);

  const experiences = [
    {
      company: 'CodeAlpha',
      role: 'AI Virtual Intern',
      period: '1 Month Virtual Internship (10 Nov - 10 Dec 2025)',
      location: 'Remote',
      description: 'Engineered computer vision, natural language processing, and conversational AI solutions during an intensive virtual Artificial Intelligence internship at CodeAlpha.',
      hasCertificate: true,
      certificate: {
        id: 'codealpha-ai-internship',
        title: 'Certificate of Completion & Letter of Recommendation',
        subTitle: 'CodeAlpha Virtual Internship Program | Artificial Intelligence',
        issuer: 'CodeAlpha (MSME Recognized)',
        recipient: 'Antro Prathik Sam M',
        desc: 'Official Certificate of Completion and Letter of Recommendation (LOR) issued by CodeAlpha for active participation and outstanding performance in the Artificial Intelligence Virtual Internship Program.',
        tags: ['CodeAlpha', 'Artificial Intelligence', 'Machine Learning', 'Computer Vision', 'NLP', 'MSME Verified'],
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
        projects: [
          'Real-time Object Detection AI (Computer Vision)',
          'Multilingual Language Translator AI',
          'Interactive FAQ Chatbot (Natural Language Processing)'
        ],
        coverage: ['Artificial Intelligence', 'Machine Learning Workflows', 'Computer Vision', 'Object Detection', 'NLP', 'Python Scripting', 'Conversational AI / Chatbots']
      },
      skills: [
        'AI',
        'Machine Learning',
        'Computer Vision',
        'Object Detection',
        'NLP',
        'Python',
        'Chatbots'
      ],
      highlights: [
        'Developed an Object Detection AI model utilizing computer vision for real-time item recognition.',
        'Built a Language Translator AI capable of seamless multilingual text translation.',
        'Designed and trained an interactive FAQ Chatbot to handle automated natural language queries.',
        'Earned Official Certificate of Completion & Letter of Recommendation (Student ID: CA/SE1/5747).'
      ]
    },
    {
      company: 'Life Changers IND',
      role: 'Web Development Intern (MEDICINE AI)',
      period: '30 Days Internship (09 Aug 2025)',
      location: 'Tirunelveli, Tamil Nadu (Hybrid)',
      description: 'Completed an intensive Web Development internship, working on project development and system analysis for MEDICINE AI with a focus on future technology integration. Awarded with performance exceeding expectations.',
      hasCertificate: true,
      certificate: {
        id: 'life-changers-internship',
        title: 'Internship Certificate in Web Development',
        subTitle: 'Life Changers IND | Project: MEDICINE AI',
        issuer: 'Life Changers IND (Enlightenment to the Future)',
        recipient: 'Mr. ANTRO PRATHIK SAM M',
        desc: 'Official Internship Certificate issued by Life Changers IND certifying successful completion of Web Development internship and project analysis for MEDICINE AI.',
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
        projects: ['MEDICINE AI (AI & Web Development Project for Future Tech)'],
        coverage: ['Web Development', 'MEDICINE AI Project', 'Python & Full Stack', 'System Analysis', 'Future Tech Integration']
      },
      skills: [
        'Web Development',
        'MEDICINE AI',
        'Python',
        'Django',
        'Database Design',
        'REST APIs',
        'Frontend Development'
      ],
      highlights: [
        'Spearheaded project development and system analysis for MEDICINE AI.',
        'Engineered responsive web applications and secure backend services.',
        'Demonstrated strong self-confidence, inquisitive problem-solving, and exceeded expectations on project deliverables.',
        'Earned official Internship Certificate from Life Changers IND (Issued 09 August 2025).'
      ]
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        
        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-subtitle">
            <Briefcase size={16} /> Career
          </div>
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.95rem' }}>
            Click on any experience card or button to view verified certificates and official credentials.
          </p>
        </div>

        {/* Timeline Container */}
        <div style={{ maxWidth: '850px', margin: '0 auto', position: 'relative' }}>
          
          {/* Vertical Glowing Timeline Line */}
          <div
            style={{
              position: 'absolute',
              top: '20px',
              bottom: '20px',
              left: '28px',
              width: '3px',
              background: 'linear-gradient(180deg, #38BDF8 0%, #A855F7 100%)',
              borderRadius: '2px',
              boxShadow: '0 0 12px rgba(56, 189, 248, 0.5)'
            }}
            className="timeline-line"
          />

          {experiences.map((exp, idx) => {
            const hasCert = Boolean(exp.certificate);

            return (
              <div key={idx} style={{ position: 'relative', paddingLeft: '4.5rem', marginBottom: '2rem' }} className="timeline-item">
                
                {/* Timeline Marker Node */}
                <div
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '20px',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'var(--gradient-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 20px rgba(56, 189, 248, 0.6)',
                    zIndex: 2
                  }}
                >
                  <Briefcase size={18} color="#FFFFFF" />
                </div>

                {/* Glass Card */}
                <div
                  className={`glass-card ${hasCert ? 'interactive' : ''}`}
                  onClick={() => {
                    if (hasCert) {
                      setSelectedCert(exp.certificate);
                    }
                  }}
                  style={{
                    padding: '2rem',
                    cursor: hasCert ? 'pointer' : 'default',
                    border: hasCert ? '1px solid rgba(56, 189, 248, 0.4)' : '1px solid var(--border-subtle)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.2rem' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
                        <span
                          style={{
                            fontSize: '0.8rem',
                            fontFamily: "'Fira Code', monospace",
                            padding: '0.25rem 0.75rem',
                            borderRadius: '9999px',
                            background: 'rgba(168, 85, 247, 0.15)',
                            color: 'var(--accent-purple)',
                            border: '1px solid rgba(168, 85, 247, 0.3)',
                            fontWeight: 700,
                            display: 'inline-block'
                          }}
                        >
                          {exp.period}
                        </span>
                        {hasCert && (
                          <span
                            style={{
                              fontSize: '0.75rem',
                              padding: '0.2rem 0.6rem',
                              borderRadius: '9999px',
                              background: 'rgba(16, 185, 129, 0.15)',
                              color: '#10B981',
                              border: '1px solid rgba(16, 185, 129, 0.3)',
                              fontWeight: 700,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            <ShieldCheck size={13} /> Verified Certificate
                          </span>
                        )}
                      </div>

                      <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
                        {exp.role}
                      </h3>
                      <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent-blue)', marginTop: '0.2rem' }}>
                        {exp.company}
                      </div>
                    </div>
                  </div>

                  <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                    {exp.description}
                  </p>

                  {/* Key Accomplishments Bullets */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '1.8rem' }}>
                    {exp.highlights.map((item, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', fontSize: '0.95rem' }}>
                        <CheckCircle size={18} color="#10B981" style={{ marginTop: '2px', flexShrink: 0 }} />
                        <span style={{ color: 'var(--text-main)' }}>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div style={{ marginBottom: hasCert ? '1.5rem' : '0' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.6rem' }}>
                      Technologies & Skills
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          style={{
                            fontSize: '0.82rem',
                            fontFamily: "'Fira Code', monospace",
                            padding: '0.3rem 0.75rem',
                            borderRadius: '6px',
                            background: 'rgba(56, 189, 248, 0.1)',
                            border: '1px solid rgba(56, 189, 248, 0.25)',
                            color: 'var(--text-main)',
                            fontWeight: 600
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Certificate Action Button */}
                  {hasCert && (
                    <button
                      className="btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCert(exp.certificate);
                      }}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        padding: '0.7rem 1.2rem',
                        borderRadius: '10px',
                        background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.2) 0%, rgba(168, 85, 247, 0.25) 100%)',
                        border: '1px solid rgba(56, 189, 248, 0.6)',
                        color: '#FFFFFF',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        cursor: 'pointer',
                        boxShadow: '0 4px 15px rgba(56, 189, 248, 0.25)',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <Eye size={17} color="#38BDF8" /> View Official Certificate & Program Details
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

      <style>{`
        @media (max-width: 640px) {
          .timeline-line {
            left: 14px !important;
          }
          .timeline-item {
            padding-left: 2.8rem !important;
          }
          .timeline-item > div:first-child {
            left: 0px !important;
            width: 30px !important;
            height: 30px !important;
          }
        }
      `}</style>
    </section>
  );
}

