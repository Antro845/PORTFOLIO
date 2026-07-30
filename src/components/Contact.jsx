import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, MapPin, Linkedin, Github, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({ loading: false, success: false, error: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ loading: false, success: false, error: 'Please fill in all required fields.' });
      return;
    }

    setStatus({ loading: true, success: false, error: '' });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      reply_to: formData.email,
      subject: formData.subject || 'Portfolio Direct Message',
      message: formData.message,
      to_email: 'antrosam16@gmail.com'
    };

    try {
      if (!serviceId || !templateId || !publicKey || serviceId === 'YOUR_SERVICE_ID') {
        throw new Error('EmailJS credentials are not configured yet. Please update VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your .env file.');
      }

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      setStatus({ loading: false, success: true, error: '' });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => {
        setStatus({ loading: false, success: false, error: '' });
      }, 5000);
    } catch (err) {
      console.error('Email send error:', err);
      setStatus({
        loading: false,
        success: false,
        error: err.message || err.text || 'Failed to send message. Please check your EmailJS configuration.'
      });
    }
  };

  const contactCards = [
    {
      icon: <Mail size={22} color="#38BDF8" />,
      title: 'Email',
      value: 'antrosam16@gmail.com',
      link: 'mailto:antrosam16@gmail.com'
    },
    {
      icon: <Linkedin size={22} color="#A855F7" />,
      title: 'LinkedIn',
      value: 'ANTRO PRATHIK SAM. M',
      link: 'https://www.linkedin.com/in/antro-prathik-sam-m-07028b2a5'
    },
    {
      icon: <Github size={22} color="#06B6D4" />,
      title: 'GitHub',
      value: 'Antro845',
      link: 'https://github.com/Antro845?tab=repositories'
    },
    {
      icon: <MapPin size={22} color="#10B981" />,
      title: 'Location',
      value: 'India',
      link: null
    }
  ];

  return (
    <section id="contact" className="section">
      <div className="container">

        {/* Section Main Header */}
        <div className="section-title-wrap" style={{ marginBottom: '2.5rem' }}>
          <div className="section-subtitle">
            <Mail size={16} /> Connect
          </div>
          <h2 className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
        </div>

        {/* Perfectly Aligned 2-Row 2-Column Grid */}
        <div
          className="contact-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gridTemplateRows: 'auto 1fr',
            gap: '1.8rem 3rem',
            alignItems: 'start'
          }}
        >
          {/* Row 1, Col 1: Intro Heading & Description */}
          <div className="contact-intro-block" style={{ gridColumn: '1 / 2', gridRow: '1 / 2' }}>
            <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.75rem', lineHeight: 1.3 }}>
              Let's Build Something <span className="gradient-text">Intelligent Together</span>
            </h3>
            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Whether you have an opportunity for an AI Engineer role, want to automate workflows using n8n and Python, or discuss custom software development — feel free to send a message!
            </p>
          </div>

          {/* Row 2, Col 1: Contact Cards (Email, LinkedIn, GitHub, Location) */}
          <div
            className="contact-cards-block"
            style={{
              gridColumn: '1 / 2',
              gridRow: '2 / 3',
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '1.1rem'
            }}
          >
            {contactCards.map((card, idx) => (
              <div
                key={idx}
                className="glass-card interactive"
                style={{
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.2rem'
                }}
              >
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  {card.icon}
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: 600 }}>{card.title}</div>
                  {card.link ? (
                    <a
                      href={card.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)', textDecoration: 'none' }}
                    >
                      {card.value}
                    </a>
                  ) : (
                    <div style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)' }}>{card.value}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Row 2, Col 2: Direct Message Box (Aligned exactly with top of Email card in Row 2) */}
          <div
            className="glass-card contact-form-block"
            style={{
              gridColumn: '2 / 3',
              gridRow: '2 / 3',
              padding: '2.2rem 2.5rem'
            }}
          >
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1.5rem' }}>
              Send a Direct Message
            </h3>

            {status.success && (
              <div
                style={{
                  padding: '1rem 1.2rem',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid #10B981',
                  color: '#10B981',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  marginBottom: '1.5rem'
                }}
              >
                <CheckCircle2 size={20} /> Thank you! Your message has been sent successfully. I will get back to you shortly.
              </div>
            )}

            {status.error && (
              <div
                style={{
                  padding: '1rem 1.2rem',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid #EF4444',
                  color: '#EF4444',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  marginBottom: '1.5rem'
                }}
              >
                <AlertCircle size={20} /> {status.error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }} className="form-row">
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: 'var(--text-muted)' }}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-main)',
                      fontFamily: 'var(--font-main)',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: 'var(--text-muted)' }}>
                    Your Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-main)',
                      fontFamily: 'var(--font-main)',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: 'var(--text-muted)' }}>
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="AI Project Inquiry / Role Opportunity"
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                    fontFamily: 'var(--font-main)',
                    outline: 'none'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem', color: 'var(--text-muted)' }}>
                  Message *
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hello Antro, I'd like to discuss an AI automation project..."
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                    fontFamily: 'var(--font-main)',
                    outline: 'none',
                    resize: 'vertical'
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={status.loading}
                className="btn btn-primary btn-glow"
                style={{ width: '100%', padding: '0.9rem', fontSize: '1rem', marginTop: '0.5rem' }}
              >
                {status.loading ? 'Sending Message...' : <><Send size={18} /> Send Message</>}
              </button>
            </form>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto !important;
          }
          .contact-intro-block,
          .contact-cards-block,
          .contact-form-block {
            grid-column: 1 / -1 !important;
            grid-row: auto !important;
          }
        }
        @media (max-width: 640px) {
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
