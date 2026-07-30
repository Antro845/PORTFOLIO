import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState('default'); // 'default' | 'interactive' | 'text'
  const [isVisible, setIsVisible] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [clickRipples, setClickRipples] = useState([]);

  // Direct DOM Refs for 120FPS ultra-smooth performance without React re-renders on mousemove
  const coreRef = useRef(null);
  const followerRef = useRef(null);
  const canvasRef = useRef(null);

  const posRef = useRef({ x: -100, y: -100 });
  const followerPosRef = useRef({ x: -100, y: -100 });
  const lastPosRef = useRef({ x: -100, y: -100 });
  const velocityRef = useRef({ speed: 0, angle: 0 });
  const particlesRef = useRef([]);

  useEffect(() => {
    // Only enable on fine pointer devices (desktop with mouse)
    if (window.matchMedia('(pointer: coarse)').matches) return;

    // Inject global cursor: none rule safely for desktop
    const styleEl = document.createElement('style');
    styleEl.innerHTML = `
      @media (pointer: fine) {
        html, body, a, button, input, textarea, select, [role="button"], .interactive {
          cursor: none !important;
        }
      }
    `;
    document.head.appendChild(styleEl);

    const onMouseMove = (e) => {
      if (!isVisible) setIsVisible(true);
      const newX = e.clientX;
      const newY = e.clientY;

      // Calculate velocity and angle for dynamic aerodynamic cursor stretching
      const dx = newX - lastPosRef.current.x;
      const dy = newY - lastPosRef.current.y;
      const dist = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);

      velocityRef.current = {
        speed: Math.min(dist, 40),
        angle: angle
      };

      lastPosRef.current = { x: newX, y: newY };
      posRef.current = { x: newX, y: newY };

      // Spawn stardust particles along movement trail
      if (dist > 3 && particlesRef.current.length < 35) {
        const count = Math.min(Math.floor(dist / 6), 2);
        for (let i = 0; i < count; i++) {
          particlesRef.current.push({
            x: newX + (Math.random() - 0.5) * 8,
            y: newY + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 1.5 - dx * 0.08,
            vy: (Math.random() - 0.5) * 1.5 - dy * 0.08,
            size: Math.random() * 2.2 + 1.2,
            alpha: 0.9,
            color: Math.random() > 0.4 ? '#38BDF8' : (Math.random() > 0.5 ? '#A855F7' : '#F472B6'),
            decay: Math.random() * 0.03 + 0.02
          });
        }
      }
    };

    const onMouseDown = (e) => {
      setIsMouseDown(true);
      const newRipple = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY
      };
      setClickRipples((prev) => [...prev.slice(-4), newRipple]);

      // Burst of particles on click
      for (let i = 0; i < 10; i++) {
        const speed = Math.random() * 4 + 2;
        const pAngle = Math.random() * Math.PI * 2;
        particlesRef.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(pAngle) * speed,
          vy: Math.sin(pAngle) * speed,
          size: Math.random() * 3 + 1.5,
          alpha: 1,
          color: i % 2 === 0 ? '#38BDF8' : '#C084FC',
          decay: Math.random() * 0.04 + 0.025
        });
      }
    };

    const onMouseUp = () => setIsMouseDown(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      const isInteractive =
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.getAttribute('role') === 'button' ||
        target.classList.contains('interactive') ||
        target.classList.contains('btn');

      const isText =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.classList.contains('selectable-text');

      if (isInteractive) {
        setCursorType('interactive');
      } else if (isText) {
        setCursorType('text');
      } else {
        setCursorType('default');
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      styleEl.remove();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible]);

  // Smooth lerp follower & direct DOM transform animation loop (120 FPS capable)
  useEffect(() => {
    let animationFrame;

    const render = () => {
      const targetX = posRef.current.x;
      const targetY = posRef.current.y;

      // Smooth lerp calculations
      followerPosRef.current.x += (targetX - followerPosRef.current.x) * 0.22;
      followerPosRef.current.y += (targetY - followerPosRef.current.y) * 0.22;

      const currentFollowerX = followerPosRef.current.x;
      const currentFollowerY = followerPosRef.current.y;

      // Update Core Pointer DOM directly
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${targetX - 4}px, ${targetY - 4}px, 0) rotate(45deg)`;
      }

      // Update Follower DOM directly
      if (followerRef.current) {
        const { speed, angle } = velocityRef.current;
        const stretchFactor = 1 + (speed / 40) * 0.4;
        const scale = isMouseDown ? 0.8 : stretchFactor;
        const scaleY = isMouseDown ? 0.8 : 1 / stretchFactor;

        followerRef.current.style.transform = `translate3d(${currentFollowerX - 18}px, ${currentFollowerY - 18}px, 0) rotate(${angle}deg) scale(${scale}, ${scaleY})`;
      }

      // Render Canvas Particles
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          particlesRef.current.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= p.decay;
            p.size *= 0.96;

            if (p.alpha > 0 && p.size > 0.2) {
              ctx.save();
              ctx.globalAlpha = Math.max(0, p.alpha);
              ctx.fillStyle = p.color;
              ctx.shadowColor = p.color;
              ctx.shadowBlur = 6;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          });

          particlesRef.current = particlesRef.current.filter((p) => p.alpha > 0 && p.size > 0.2);
        }
      }

      animationFrame = requestAnimationFrame(render);
    };

    animationFrame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrame);
  }, [isMouseDown]);

  // Resize canvas overlay on window resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Remove old ripples after animation
  useEffect(() => {
    if (clickRipples.length === 0) return;
    const timer = setTimeout(() => {
      setClickRipples((prev) => prev.slice(1));
    }, 600);
    return () => clearTimeout(timer);
  }, [clickRipples]);

  if (!isVisible) return null;

  const isHovered = cursorType === 'interactive';
  const isText = cursorType === 'text';

  return (
    <>
      {/* Canvas for Stardust Trail Particles (Top level z-index 10000000) */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 9999998
        }}
      />

      {/* Click Burst Shockwave Ripples */}
      {clickRipples.map((ripple) => (
        <div
          key={ripple.id}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            border: '2px solid rgba(56, 189, 248, 0.9)',
            boxShadow: '0 0 20px rgba(168, 85, 247, 0.8), inset 0 0 15px rgba(56, 189, 248, 0.5)',
            transform: `translate3d(${ripple.x - 30}px, ${ripple.y - 30}px, 0) scale(0)`,
            animation: 'cursorRippleAnim 0.6s cubic-bezier(0.1, 0.8, 0.3, 1) forwards',
            pointerEvents: 'none',
            zIndex: 9999997
          }}
        />
      ))}

      {/* Dynamic Main Follower Halo (Always visible with 10 Million Z-Index) */}
      <div
        ref={followerRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isText ? '6px' : isHovered ? '54px' : '36px',
          height: isText ? '28px' : isHovered ? '54px' : '36px',
          borderRadius: isText ? '3px' : isHovered ? '12px' : '50%',
          border: isText
            ? 'none'
            : isHovered
            ? '1.5px dashed rgba(168, 85, 247, 0.95)'
            : '1.8px solid rgba(56, 189, 248, 0.85)',
          background: isText
            ? 'linear-gradient(to bottom, #38BDF8, #A855F7)'
            : isHovered
            ? 'radial-gradient(circle, rgba(168, 85, 247, 0.35) 0%, rgba(56, 189, 248, 0.15) 70%)'
            : 'transparent',
          boxShadow: isText
            ? '0 0 12px #38BDF8, 0 0 4px #000000'
            : isHovered
            ? '0 0 25px rgba(168, 85, 247, 0.6), inset 0 0 15px rgba(56, 189, 248, 0.4), 0 0 4px #000000'
            : '0 0 15px rgba(56, 189, 248, 0.4), 0 0 3px rgba(0,0,0,0.8)',
          pointerEvents: 'none',
          zIndex: 9999999,
          transition:
            'width 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275), height 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275), border-radius 0.2s ease, background 0.2s ease'
        }}
      />

      {/* Cyber Core Pointer (Exact Mouse Location - Z-Index 10 Million) */}
      {!isText && (
        <div
          ref={coreRef}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: isHovered ? '10px' : '8px',
            height: isHovered ? '10px' : '8px',
            background: isHovered
              ? 'linear-gradient(135deg, #F472B6, #C084FC)'
              : 'linear-gradient(135deg, #38BDF8, #818CF8)',
            borderRadius: '2px',
            outline: '1px solid rgba(0, 0, 0, 0.7)',
            boxShadow: isHovered
              ? '0 0 12px #F472B6, 0 0 20px #C084FC'
              : '0 0 12px #38BDF8, 0 0 18px #818CF8',
            pointerEvents: 'none',
            zIndex: 10000000,
            transition: 'background 0.2s ease, box-shadow 0.2s ease'
          }}
        />
      )}

      {/* Keyframes for Click Ripple Animation */}
      <style>{`
        @keyframes cursorRippleAnim {
          0% {
            transform: translate3d(${clickRipples[clickRipples.length - 1]?.x - 30 || 0}px, ${
        clickRipples[clickRipples.length - 1]?.y - 30 || 0
      }px, 0) scale(0.2);
            opacity: 1;
          }
          100% {
            transform: translate3d(${clickRipples[clickRipples.length - 1]?.x - 30 || 0}px, ${
        clickRipples[clickRipples.length - 1]?.y - 30 || 0
      }px, 0) scale(2.2);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}
