import React, { useEffect, useState } from 'react';
import { Cpu, Terminal, Sparkles } from 'lucide-react';

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing AI Neural Engine...');

  useEffect(() => {
    const statuses = [
      'Initializing AI Neural Engine...',
      'Loading LLM Models & n8n Workflows...',
      'Connecting Django & MongoDB Services...',
      'Launching Portfolio of Antro Prathik Sam...'
    ];

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => onFinish(), 400);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 15) + 5;
        if (next > 25 && next <= 55) setStatusText(statuses[1]);
        if (next > 55 && next <= 85) setStatusText(statuses[2]);
        if (next > 85) setStatusText(statuses[3]);
        return next > 100 ? 100 : next;
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#070A12',
        zIndex: 10000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#F8FAFC',
        fontFamily: "'Fira Code', monospace"
      }}
    >
      {/* Glowing AI Core Icon */}
      <div style={{ position: 'relative', marginBottom: '2rem' }}>
        <div
          style={{
            position: 'absolute',
            inset: -15,
            background: 'radial-gradient(circle, rgba(56,189,248,0.4) 0%, rgba(168,85,247,0.2) 70%, transparent 100%)',
            borderRadius: '50%',
            filter: 'blur(10px)',
            animation: 'pulseGlow 2s infinite'
          }}
        />
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, #38BDF8 0%, #A855F7 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            boxShadow: '0 0 30px rgba(56, 189, 248, 0.5)'
          }}
        >
          <Cpu size={40} color="#FFFFFF" />
        </div>
      </div>

      <div
        style={{
          fontSize: '1.4rem',
          fontWeight: 700,
          fontFamily: "'Outfit', sans-serif",
          letterSpacing: '1px',
          marginBottom: '0.5rem',
          background: 'linear-gradient(135deg, #38BDF8, #A855F7)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}
      >
        ANTRO PRATHIK SAM
      </div>

      <div style={{ fontSize: '0.85rem', color: '#94A3B8', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Terminal size={16} color="#38BDF8" /> {statusText}
      </div>

      {/* Progress Bar Container */}
      <div
        style={{
          width: '280px',
          height: '6px',
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '10px',
          overflow: 'hidden',
          position: 'relative',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #38BDF8, #A855F7)',
            borderRadius: '10px',
            transition: 'width 0.15s ease-out',
            boxShadow: '0 0 10px #38BDF8'
          }}
        />
      </div>

      <div style={{ marginTop: '0.8rem', fontSize: '0.9rem', color: '#38BDF8', fontWeight: 600 }}>
        {progress}%
      </div>
    </div>
  );
}
