import React, { useState } from 'react';
import { Layers, Github, Sparkles, Bot, Workflow, Eye, MessageSquare, Globe, ShoppingBag } from 'lucide-react';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = [
    {
      id: 'resume-screening',
      title: 'AI Resume Screening Automation',
      category: 'AI',
      categoryLabel: 'AI & Automation Workflow',
      icon: <Workflow size={28} color="#FF6D5A" />,
      description: 'Developed an AI-powered Resume Screening System using n8n workflows and the Mistral Chat Model. The application extracts text from PDF, DOCX, and Word documents, evaluates resumes using AI, automates candidate screening, and streamlines hiring.',
      features: [
        'Automated PDF, DOCX & Word parsing',
        'n8n AI Workflow Automation Engine',
        'Mistral AI LLM Resume Evaluation',
        'Structured Candidate Scoring & Filtering',
        'Automated Email & Webhook notifications'
      ],
      tech: ['Python', 'n8n', 'Mistral AI', 'PDF Processing', 'Automation'],
      githubUrl: 'https://github.com/Antro845?tab=repositories',
      gradient: 'linear-gradient(135deg, rgba(255,109,90,0.15) 0%, rgba(168,85,247,0.1) 100%)'
    },
    {
      id: 'medai',
      title: 'MedAI - AI Medical Assistant',
      category: 'AI',
      categoryLabel: 'AI & Full Stack Healthcare',
      icon: <Bot size={28} color="#38BDF8" />,
      description: 'An intelligent AI-powered medical assistant built with Django and MongoDB Atlas. It provides medicine information, symptom assistance, healthcare guidance, and integrates structured medicine datasets with smart search functionality.',
      features: [
        'Medicine Search & Dataset Querying',
        'MongoDB Atlas Vector & Document Store',
        'Healthcare Assistant Prompt Queries',
        'Django REST API Backend',
        'Intelligent Symptom Triage Guidance'
      ],
      tech: ['Python', 'Django', 'MongoDB', 'REST API'],
      githubUrl: 'https://github.com/Antro845?tab=repositories',
      gradient: 'linear-gradient(135deg, rgba(56,189,248,0.15) 0%, rgba(59,130,246,0.1) 100%)'
    },
    {
      id: 'object-detection',
      title: 'AI Object Detection System',
      category: 'Vision',
      categoryLabel: 'Computer Vision & Deep Learning',
      icon: <Eye size={28} color="#06B6D4" />,
      description: 'Developed an object detection application using YOLOv8 that detects real-time objects with high accuracy. Integrated Flask backend with OpenCV for live video stream detection.',
      features: [
        'YOLOv8 Deep Neural Network Model',
        'OpenCV Real-Time Video Stream Capture',
        'Flask Microservice Backend',
        'High-Accuracy Multi-Class Bounding Boxes',
        'Optimized FPS Real-Time Inference'
      ],
      tech: ['YOLOv8', 'OpenCV', 'Flask', 'Deep Learning', 'Python'],
      githubUrl: 'https://github.com/Antro845?tab=repositories',
      gradient: 'linear-gradient(135deg, rgba(6,182,212,0.15) 0%, rgba(16,185,129,0.1) 100%)'
    },
    {
      id: 'faq-chatbot',
      title: 'AI FAQ Chatbot',
      category: 'AI',
      categoryLabel: 'Natural Language Processing',
      icon: <MessageSquare size={28} color="#A855F7" />,
      description: 'Built an intelligent chatbot capable of answering frequently asked questions using Natural Language Processing and AI algorithms to improve customer support turnarounds.',
      features: [
        'NLP Intent & Entity Recognition',
        'Context-Aware Conversational Logic',
        'Custom FAQ Knowledge Base Integration',
        'Fast Inference & Low Latency Answers'
      ],
      tech: ['Python', 'NLP', 'Chatbot', 'AI'],
      githubUrl: 'https://github.com/Antro845?tab=repositories',
      gradient: 'linear-gradient(135deg, rgba(168,85,247,0.15) 0%, rgba(236,72,153,0.1) 100%)'
    },
    {
      id: 'translator',
      title: 'Language Translator App',
      category: 'AI',
      categoryLabel: 'AI Translation & NLP',
      icon: <Globe size={28} color="#3B82F6" />,
      description: 'Created a multilingual language translation application capable of translating text across multiple languages using AI translation APIs with high linguistic accuracy.',
      features: [
        'Multi-Language Neural Translation',
        'Auto-Language Detection Engine',
        'Clean User Translation Interface',
        'API Token Optimization'
      ],
      tech: ['Python', 'Translation API'],
      githubUrl: 'https://github.com/Antro845?tab=repositories',
      gradient: 'linear-gradient(135deg, rgba(59,130,246,0.15) 0%, rgba(6,182,212,0.1) 100%)'
    },
    {
      id: 'ecommerce-fashion',
      title: 'E-Commerce Fashion Website',
      category: 'Web',
      categoryLabel: 'Django Full Stack Platform',
      icon: <ShoppingBag size={28} color="#EC4899" />,
      description: 'Designed and developed a complete fashion e-commerce platform using Django featuring authentication, product management, shopping cart, order management, and admin dashboard.',
      features: [
        'User Authentication & Profile Management',
        'Dynamic Product Catalog & Filtering',
        'Shopping Cart & Checkout Logic',
        'MySQL Relational Database Design',
        'Comprehensive Admin Management Dashboard'
      ],
      tech: ['Python', 'Django', 'MySQL', 'Bootstrap'],
      githubUrl: 'https://github.com/Antro845?tab=repositories',
      gradient: 'linear-gradient(135deg, rgba(236,72,153,0.15) 0%, rgba(168,85,247,0.1) 100%)'
    }
  ];

  const filters = [
    { id: 'All', label: 'All Projects' },
    { id: 'AI', label: 'AI & GenAI' },
    { id: 'Automation', label: 'Automation & n8n' },
    { id: 'Vision', label: 'Computer Vision' },
    { id: 'Web', label: 'Web & Full Stack' }
  ];

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter((p) => {
      if (activeFilter === 'Automation') return p.tech.includes('n8n') || p.tech.includes('Automation');
      return p.category === activeFilter;
    });

  return (
    <section id="projects" className="section">
      <div className="container">

        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-subtitle">
            <Sparkles size={16} /> Showcase
          </div>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.95rem' }}>
            Click on any project to view architecture details, system features, and source code.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`btn ${activeFilter === f.id ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.55rem 1.3rem', fontSize: '0.88rem' }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card interactive"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '2rem',
                background: `var(--bg-card)`,
                cursor: 'pointer',
                border: '1px solid var(--border-subtle)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
              onClick={() => setSelectedProject(project)}
            >
              <div>
                {/* Header Icon & Category Badge */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
                  <div
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '16px',
                      background: project.gradient,
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 0 20px rgba(0,0,0,0.3)'
                    }}
                  >
                    {project.icon}
                  </div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontFamily: "'Fira Code', monospace",
                      padding: '0.3rem 0.75rem',
                      borderRadius: '6px',
                      background: 'rgba(255,255,255,0.05)',
                      color: 'var(--accent-blue)',
                      border: '1px solid var(--border-subtle)',
                      fontWeight: 600
                    }}
                  >
                    {project.categoryLabel}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.8rem', lineHeight: 1.3 }}>
                  {project.title}
                </h3>

                <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tech Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: '0.78rem',
                        fontFamily: "'Fira Code', monospace",
                        padding: '0.2rem 0.6rem',
                        borderRadius: '6px',
                        background: 'rgba(56, 189, 248, 0.08)',
                        border: '1px solid rgba(56, 189, 248, 0.2)',
                        color: 'var(--text-main)'
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* View Project Action Buttons */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.8rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border-subtle)'
                  }}
                >
                  <button
                    className="btn btn-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                    style={{
                      flex: 1,
                      padding: '0.6rem 1rem',
                      fontSize: '0.85rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      fontWeight: 700
                    }}
                  >
                    <Eye size={16} /> View Details
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      onClick={(e) => e.stopPropagation()}
                      title="View Source Code on GitHub"
                      style={{
                        padding: '0.6rem 0.9rem',
                        fontSize: '0.85rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.3rem'
                      }}
                    >
                      <Github size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modal Popup */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
