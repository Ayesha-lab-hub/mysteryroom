import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, CheckCircle2, Sparkles, Compass } from 'lucide-react';
import { sfx } from '../utils/soundEffects';

export const CampusRadarMap = ({ locations = [], caseNumber = 'CASE #001', onSelectLocation }) => {
  if (!locations || locations.length === 0) return null;

  const coords = locations.length >= 5
    ? [
        { x: '18%', y: '28%' },
        { x: '78%', y: '25%' },
        { x: '50%', y: '50%' },
        { x: '22%', y: '76%' },
        { x: '78%', y: '75%' }
      ]
    : locations.length === 2
    ? [
        { x: '26%', y: '48%' },
        { x: '74%', y: '48%' }
      ]
    : [
        { x: '18%', y: '34%' },
        { x: '78%', y: '28%' },
        { x: '50%', y: '74%' },
        { x: '76%', y: '72%' }
      ];

  const isCase2 = caseNumber.includes('002');
  const isCase3 = caseNumber.includes('003');

  return (
    <div
      className="glass-card"
      style={{
        padding: '1.1rem 1.25rem',
        marginBottom: '1.5rem',
        border: '1px solid rgba(34, 211, 238, 0.35)',
        background: 'radial-gradient(circle at center, rgba(14, 24, 54, 0.92), rgba(7, 10, 26, 0.96))',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '0.75rem',
        flexWrap: 'wrap',
        gap: '0.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Compass size={18} color="var(--cyan)" />
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.95rem', color: '#fff', fontWeight: 700 }}>
            {isCase3 ? 'SECURE COMPOUND LIVE RADAR MAP' : isCase2 ? 'DATACENTER LIVE RADAR MAP' : 'CAMPUS LIVE RADAR MAP'}
          </span>
        </div>
        <span style={{ fontSize: '0.74rem', fontFamily: 'var(--font-tech)', color: 'var(--amber)' }}>
          👆 Tap any blinking location pin to enter 3D scene!
        </span>
      </div>

      {/* Radar Map Stage */}
      <div style={{
        position: 'relative',
        height: '215px',
        width: '100%',
        borderRadius: 'var(--radius-md)',
        backgroundColor: '#040917',
        border: '1px solid rgba(34, 211, 238, 0.25)',
        overflow: 'hidden'
      }}>
        {/* Blueprint Grid + Animated Escape Trail */}
        <svg viewBox="0 0 800 220" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          {/* Grid Lines */}
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 52} y1="0" x2={i * 52} y2="220" stroke="rgba(34, 211, 238, 0.08)" strokeWidth="1" />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 50} x2="800" y2={i * 50} stroke="rgba(34, 211, 238, 0.08)" strokeWidth="1" />
          ))}

          {/* Radar Concentric Rings */}
          <circle cx="400" cy="110" r="60" fill="none" stroke="rgba(34, 211, 238, 0.14)" strokeWidth="1.5" />
          <circle cx="400" cy="110" r="125" fill="none" stroke="rgba(34, 211, 238, 0.1)" strokeWidth="1.5" />
          <circle cx="400" cy="110" r="210" fill="none" stroke="rgba(34, 211, 238, 0.08)" strokeWidth="1.5" />

          {/* Connecting Corridors */}
          <line x1="145" y1="75" x2="625" y2="62" stroke="rgba(124, 92, 255, 0.35)" strokeWidth="2.5" strokeDasharray="6 6" />
          <line x1="145" y1="75" x2="210" y2="165" stroke="rgba(239, 68, 68, 0.55)" strokeWidth="3" strokeDasharray="8 6" />
          <line x1="210" y1="165" x2="610" y2="158" stroke="rgba(239, 68, 68, 0.55)" strokeWidth="3" strokeDasharray="8 6" />
          <line x1="625" y1="62" x2="610" y2="158" stroke="rgba(124, 92, 255, 0.35)" strokeWidth="2.5" strokeDasharray="6 6" />

          {/* Animated Moving Culprit Signal Dot */}
          <motion.circle
            r="6"
            fill="#ef4444"
            animate={{
              cx: [145, 210, 610, 145],
              cy: [75, 165, 158, 75]
            }}
            transition={{ repeat: Infinity, duration: 7, ease: 'linear' }}
          />
        </svg>

        {/* Rotating Radar Sweep Line */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 5, ease: 'linear' }}
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: '260px',
            height: '2px',
            transformOrigin: '0% 50%',
            background: 'linear-gradient(90deg, rgba(34, 211, 238, 0.65), transparent)',
            pointerEvents: 'none'
          }}
        />

        {/* Clickable Room Nodes */}
        {locations.slice(0, 5).map((loc, idx) => {
          const pos = coords[idx] || coords[0];
          return (
            <motion.button
              key={loc.id}
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                sfx.playClick();
                if (onSelectLocation) onSelectLocation(loc);
              }}
              style={{
                position: 'absolute',
                left: pos.x,
                top: pos.y,
                transform: 'translate(-50%, -50%)',
                zIndex: 5,
                padding: '0.4rem 0.75rem',
                borderRadius: '12px',
                border: loc.visited ? '2px solid var(--emerald)' : '2px solid var(--amber)',
                background: loc.visited ? 'rgba(6, 78, 59, 0.85)' : 'rgba(15, 12, 41, 0.9)',
                boxShadow: loc.visited ? '0 0 15px rgba(52, 211, 153, 0.35)' : '0 0 18px rgba(251, 191, 36, 0.45)',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                whiteSpace: 'nowrap'
              }}
            >
              {loc.visited ? (
                <CheckCircle2 size={14} color="#34D399" />
              ) : (
                <motion.span
                  animate={{ scale: [1, 1.35, 1] }}
                  transition={{ repeat: Infinity, duration: 1.2 }}
                  style={{ display: 'flex' }}
                >
                  <Sparkles size={14} color="#FBBF24" />
                </motion.span>
              )}
              <span style={{ fontSize: '0.78rem', fontWeight: 700, fontFamily: 'var(--font-tech)' }}>
                {loc.name}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
