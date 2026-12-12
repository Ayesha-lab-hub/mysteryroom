import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Sparkles } from 'lucide-react';
import { sfx } from '../utils/soundEffects';

export const BreakthroughSlash = ({
  isOpen,
  title = "BREAKTHROUGH!",
  subtitle = "CRITICAL FORENSIC CONNECTION ESTABLISHED",
  badge = "EVIDENCE CORROBORATION",
  onComplete
}) => {
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!isOpen) return;
    sfx.playBreakthrough();
    const timer = setTimeout(() => {
      if (onCompleteRef.current) onCompleteRef.current();
    }, 1500);
    return () => clearTimeout(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        onClick={() => {
          if (onCompleteRef.current) onCompleteRef.current();
        }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          pointerEvents: 'auto',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden'
        }}
      >
        {/* Backdrop flash */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.45, 0.2, 0] }}
          transition={{ duration: 1.5 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle, rgba(34, 211, 238, 0.4) 0%, rgba(255, 92, 168, 0.4) 50%, rgba(15, 12, 41, 0.95) 100%)'
          }}
        />

        {/* Diagonal Speedline Streaks */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: [0, 1, 0.7, 0], scale: 1.2 }}
          transition={{ duration: 1.4 }}
          style={{
            position: 'absolute',
            inset: '-50%',
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 15px, rgba(34, 211, 238, 0.15) 15px, rgba(34, 211, 238, 0.15) 30px)',
            transform: 'rotate(-12deg)'
          }}
        />

        {/* Diagonal Slicing Slash Ribbon */}
        <motion.div
          initial={{ x: '-120%', skewX: -25 }}
          animate={{ x: '0%', skewX: -20 }}
          exit={{ x: '120%', skewX: -25 }}
          transition={{ type: 'spring', damping: 14, stiffness: 120 }}
          style={{
            position: 'relative',
            width: '130vw',
            padding: '1.75rem 0',
            background: 'linear-gradient(90deg, rgba(255, 92, 168, 0.95) 0%, rgba(124, 92, 255, 0.98) 50%, rgba(34, 211, 238, 0.95) 100%)',
            borderTop: '4px solid #FFFFFF',
            borderBottom: '4px solid #22D3EE',
            boxShadow: '0 0 60px rgba(34, 211, 238, 0.8), 0 0 100px rgba(255, 92, 168, 0.6)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transform: 'rotate(-6deg)'
          }}
        >
          {/* Top Badge */}
          <div style={{
            fontFamily: 'var(--font-tech)',
            fontSize: '0.9rem',
            color: '#FFFFFF',
            letterSpacing: '0.25em',
            fontWeight: 800,
            textTransform: 'uppercase',
            marginBottom: '0.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            textShadow: '0 0 10px rgba(0, 0, 0, 0.8)'
          }}>
            <Sparkles size={16} />
            {badge}
            <Sparkles size={16} />
          </div>

          {/* Main Huge Slogan */}
          <motion.h1
            initial={{ scale: 0.6, letterSpacing: '0.05em' }}
            animate={{ scale: [0.8, 1.15, 1], letterSpacing: '0.15em' }}
            transition={{ duration: 0.5 }}
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: 900,
              color: '#FFFFFF',
              margin: 0,
              fontFamily: 'var(--font-heading)',
              textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 0 40px #FFFFFF',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}
          >
            <Zap size={44} fill="#FBBF24" color="#FBBF24" />
            {title}
            <Zap size={44} fill="#FBBF24" color="#FBBF24" />
          </motion.h1>

          {/* Subtitle */}
          <div style={{
            fontSize: 'clamp(0.85rem, 2vw, 1.15rem)',
            fontFamily: 'var(--font-tech)',
            color: '#FFFFFF',
            letterSpacing: '0.1em',
            fontWeight: 700,
            marginTop: '0.35rem',
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
            padding: '0.25rem 1.25rem',
            borderRadius: '9999px',
            border: '1px solid rgba(255, 255, 255, 0.5)'
          }}>
            {subtitle}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
