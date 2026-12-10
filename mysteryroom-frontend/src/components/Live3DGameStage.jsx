import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ShieldAlert, Sparkles } from 'lucide-react';

/**
 * Live 3D Picturized Game Stage & Animated Video Diorama.
 * Renders a perspective-tilted 3D floor grid, sweeping police searchlights,
 * animated crime-scene silhouettes, floating 3D props, and mouse-reactive 3D camera parallax.
 */
export const Live3DGameStage = ({
  variant = 'trailer', // 'trailer' (Landing Home Page) | 'banner' (Case Dashboard)
  caseNumber = 'CASE #001',
  title = 'The Missing Prototype',
  onQuickPlay
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const isCase2 = caseNumber.includes('002');
  const isCase3 = caseNumber.includes('003');

  const theme = isCase3
    ? {
        sky: 'linear-gradient(180deg, #120714 0%, #240c1f 55%, #09060d 100%)',
        gridColor: 'rgba(251, 191, 36, 0.35)',
        accent: '#FBBF24',
        glow: 'rgba(251, 191, 36, 0.45)',
        label: 'HARD CASE • DEAN VAULT HEIST'
      }
    : isCase2
    ? {
        sky: 'linear-gradient(180deg, #16060b 0%, #2b0912 55%, #070914 100%)',
        gridColor: 'rgba(244, 63, 94, 0.38)',
        accent: '#F43F5E',
        glow: 'rgba(244, 63, 94, 0.45)',
        label: 'MEDIUM CASE • SERVER BLACKOUT'
      }
    : {
        sky: 'linear-gradient(180deg, #07131f 0%, #101f33 55%, #080712 100%)',
        gridColor: 'rgba(34, 211, 238, 0.35)',
        accent: '#22D3EE',
        glow: 'rgba(34, 211, 238, 0.45)',
        label: variant === 'trailer' ? 'LIVE 3D CRIME ENGINE' : 'EASY CASE • PROTOTYPE THEFT'
      };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 8,
      ry: nx * 10
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const height = variant === 'trailer' ? '330px' : '235px';

  return (
    <div
      className="scene-3d-perspective"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ width: '100%', marginBottom: variant === 'banner' ? '1.5rem' : '0' }}
    >
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 160, damping: 18 }}
        style={{
          position: 'relative',
          width: '100%',
          height,
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          background: theme.sky,
          border: `2px solid ${theme.accent}66`,
          boxShadow: `0 22px 55px rgba(0, 0, 0, 0.8), 0 0 35px ${theme.glow}`,
          transformStyle: 'preserve-3d'
        }}
      >
        {/* 1. REAL CSS 3D PERSPECTIVE MOVING CYBER FLOOR */}
        <div style={{
          position: 'absolute',
          left: '-30%',
          right: '-30%',
          bottom: '-65px',
          height: '210px',
          perspective: '420px',
          pointerEvents: 'none',
          zIndex: 1
        }}>
          <motion.div
            animate={{ backgroundPositionY: ['0px', '40px'] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
            style={{
              width: '100%',
              height: '100%',
              transform: 'rotateX(68deg)',
              transformOrigin: 'center bottom',
              backgroundImage: `
                linear-gradient(${theme.gridColor} 1px, transparent 1px),
                linear-gradient(90deg, ${theme.gridColor} 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
              maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 100%)',
              WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 100%)'
            }}
          />
        </div>

        {/* 2. SWEEPING POLICE / DRONE VOLUMETRIC SEARCHLIGHTS */}
        <motion.div
          animate={{ rotate: [-28, 22, -28] }}
          transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '-30px',
            left: '20%',
            width: '220px',
            height: '420px',
            transformOrigin: 'top center',
            background: `linear-gradient(to bottom, ${theme.accent}44, transparent 85%)`,
            clipPath: 'polygon(45% 0%, 55% 0%, 100% 100%, 0% 100%)',
            pointerEvents: 'none',
            zIndex: 2
          }}
        />
        <motion.div
          animate={{ rotate: [26, -24, 26] }}
          transition={{ repeat: Infinity, duration: 6.8, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '-30px',
            right: '18%',
            width: '220px',
            height: '420px',
            transformOrigin: 'top center',
            background: 'linear-gradient(to bottom, rgba(251, 191, 36, 0.25), transparent 85%)',
            clipPath: 'polygon(45% 0%, 55% 0%, 100% 100%, 0% 100%)',
            pointerEvents: 'none',
            zIndex: 2
          }}
        />

        {/* 3. ANIMATED 3D VECTOR DIORAMA LAYER (SCENE-SPECIFIC) */}
        <svg
          viewBox="0 0 1000 320"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 3 }}
        >
          {/* City / Campus 3D Silhouette Skyline in Depth */}
          <g opacity="0.55">
            <rect x="30" y="130" width="75" height="190" fill="#0b0f1e" stroke={theme.accent} strokeOpacity="0.25" />
            <rect x="120" y="95" width="90" height="225" fill="#10172b" stroke={theme.accent} strokeOpacity="0.25" />
            <rect x="780" y="105" width="95" height="215" fill="#10172b" stroke={theme.accent} strokeOpacity="0.25" />
            <rect x="890" y="140" width="80" height="180" fill="#0b0f1e" stroke={theme.accent} strokeOpacity="0.25" />
          </g>

          {/* Falling Neon Rain / Digital Sparks */}
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.line
              key={i}
              x1={(i * 59) % 1000}
              y1={-20}
              x2={((i * 59) % 1000) - 14}
              y2={340}
              stroke={theme.accent}
              strokeOpacity="0.25"
              strokeWidth="1.5"
              strokeDasharray="10 28"
              animate={{ y: [0, 70] }}
              transition={{ repeat: Infinity, duration: 0.55, delay: (i % 4) * 0.12 }}
            />
          ))}

          {/* Animated Suspect Running / Sneaking Across 3D Stage */}
          <motion.g
            initial={{ x: -120 }}
            animate={{ x: [80, 780, 80] }}
            transition={{ repeat: Infinity, duration: 11, ease: 'easeInOut' }}
          >
            <ellipse cx="0" cy="268" rx="34" ry="9" fill="rgba(0,0,0,0.65)" />
            <motion.g
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 0.45 }}
            >
              <circle cx="0" cy="175" r="20" fill="#050814" stroke={theme.accent} strokeWidth="2.5" />
              <circle cx="7" cy="173" r="3" fill="#F43F5E" />
              <path d="M -22 204 Q 0 190 22 204 L 26 266 L -26 266 Z" fill="#090d1e" stroke={theme.accent} strokeWidth="2" />
              {/* Carried Stolen Loot */}
              <rect x="18" y="218" width="22" height="16" rx="3" fill="#FBBF24" />
            </motion.g>
          </motion.g>

          {/* Flying Security Scanner Drone Overhead */}
          <motion.g
            animate={{ x: [760, 200, 760], y: [55, 42, 55] }}
            transition={{ repeat: Infinity, duration: 7.5, ease: 'easeInOut' }}
          >
            <polygon points="0,12 -38,135 38,135" fill={`${theme.accent}22`} />
            <ellipse cx="0" cy="0" rx="28" ry="10" fill="#0f172a" stroke={theme.accent} strokeWidth="2" />
            <circle cx="0" cy="0" r="5" fill="#F43F5E" />
            <line x1="-34" y1="-6" x2="-18" y2="-6" stroke="#cbd5e1" strokeWidth="2.5" />
            <line x1="18" y1="-6" x2="34" y2="-6" stroke="#cbd5e1" strokeWidth="2.5" />
          </motion.g>
        </svg>

        {/* 4. LEVITATING 3D HOLOGRAM PROP (CENTER-RIGHT) */}
        <motion.div
          animate={{ y: [-8, 8, -8], rotateY: [0, 18, 0, -18, 0] }}
          transition={{ repeat: Infinity, duration: 4.2, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            right: variant === 'trailer' ? '7%' : '5%',
            top: variant === 'trailer' ? '20%' : '18%',
            zIndex: 5,
            padding: '0.85rem 1.1rem',
            borderRadius: '16px',
            background: 'rgba(10, 8, 24, 0.85)',
            border: `2px solid ${theme.accent}`,
            boxShadow: `0 0 28px ${theme.glow}, inset 0 0 18px ${theme.accent}33`,
            transformStyle: 'preserve-3d',
            textAlign: 'center',
            pointerEvents: 'none'
          }}
        >
          <div style={{ fontSize: '2.1rem', lineHeight: 1 }}>
            {isCase3 ? '🔐' : isCase2 ? '⚡' : '💾'}
          </div>
          <div style={{
            fontSize: '0.68rem',
            fontFamily: 'var(--font-tech)',
            color: theme.accent,
            fontWeight: 800,
            marginTop: '0.35rem',
            letterSpacing: '0.08em'
          }}>
            {isCase3 ? 'VAULT #03' : isCase2 ? 'BREAKER #4' : 'STOLEN USB'}
          </div>
        </motion.div>

        {/* 5. FOREGROUND HUD OVERLAY */}
        <div style={{
          position: 'absolute',
          top: '14px',
          left: '16px',
          zIndex: 6,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(0, 0, 0, 0.65)',
          padding: '0.3rem 0.75rem',
          borderRadius: '999px',
          border: `1px solid ${theme.accent}66`
        }}>
          <motion.span
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 0.9 }}
            style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#F43F5E' }}
          />
          <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-tech)', color: '#fff', fontWeight: 700, letterSpacing: '0.08em' }}>
            {theme.label}
          </span>
        </div>

        {/* Diagonal Neon Crime Tape */}
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '-44px',
          transform: 'rotate(22deg)',
          backgroundColor: '#FBBF24',
          color: '#09090b',
          fontFamily: 'var(--font-heading)',
          fontWeight: 900,
          fontSize: '0.68rem',
          letterSpacing: '0.16em',
          padding: '0.3rem 3.2rem',
          boxShadow: '0 4px 14px rgba(251, 191, 36, 0.5)',
          zIndex: 6,
          userSelect: 'none'
        }}>
          CRIME SCENE // {variant === 'trailer' ? 'LIVE DEMO' : caseNumber}
        </div>

        {/* Bottom Title & Optional Quick Play */}
        <div style={{
          position: 'absolute',
          bottom: '1.1rem',
          left: '1.4rem',
          right: '1.4rem',
          zIndex: 6,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '0.75rem'
        }}>
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.72rem',
              fontFamily: 'var(--font-tech)',
              color: theme.accent,
              marginBottom: '0.2rem'
            }}>
              <ShieldAlert size={13} />
              {variant === 'trailer' ? 'INTERACTIVE 3D DETECTIVE ENGINE' : `${caseNumber} ACTIVE INVESTIGATION`}
            </div>
            <h2 style={{
              fontSize: variant === 'trailer' ? 'clamp(1.35rem, 2.8vw, 1.9rem)' : 'clamp(1.4rem, 3vw, 2.1rem)',
              color: '#FFFFFF',
              margin: 0,
              textShadow: '0 4px 16px rgba(0, 0, 0, 0.9)'
            }}>
              {variant === 'trailer' ? '3D Crime Scenes • Live CCTV • Voice Suspects' : title}
            </h2>
          </div>

          {variant === 'trailer' && onQuickPlay && (
            <button
              type="button"
              onClick={onQuickPlay}
              className="btn btn-primary btn-sm"
              style={{
                background: 'linear-gradient(135deg, #F43F5E, #F59E0B)',
                boxShadow: '0 4px 20px rgba(244, 63, 94, 0.5)',
                gap: '0.4rem'
              }}
            >
              <Play size={14} fill="currentColor" />
              Watch &amp; Play Now
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};
