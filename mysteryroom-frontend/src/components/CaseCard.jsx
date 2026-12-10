import React from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Award, ChevronRight, ShieldAlert, Cpu, Search } from 'lucide-react';
import { sfx } from '../utils/soundEffects';

export const CaseCard = ({ mysteryCase, onStartOrResume, onViewResult }) => {
  const getDifficultyBadge = (diff) => {
    switch (diff) {
      case 'EASY':
        return <span className="badge badge-easy">EASY</span>;
      case 'MEDIUM':
        return <span className="badge badge-medium">MEDIUM</span>;
      case 'HARD':
        return <span className="badge badge-hard">HARD</span>;
      default:
        return <span className="badge">{diff}</span>;
    }
  };

  const getStatusChip = (status) => {
    switch (status) {
      case 'IN_PROGRESS':
        return <span className="status-chip status-in-progress">IN PROGRESS</span>;
      case 'COMPLETED':
        return <span className="status-chip status-completed">SOLVED</span>;
      default:
        return <span className="status-chip status-not-started">NOT STARTED</span>;
    }
  };

  const handleAction = (callback, id) => {
    sfx.playClick();
    callback(id);
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="glass-card game-3d-tilt"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '0',
        overflow: 'hidden',
        position: 'relative',
        border: mysteryCase.playerStatus === 'IN_PROGRESS'
          ? '1px solid var(--amber)'
          : mysteryCase.playerStatus === 'COMPLETED'
          ? '1px solid var(--emerald)'
          : '1px solid var(--glass-border)'
      }}
    >
      <div className="glass-card-glow" />

      {/* Themed Case Card Top Artwork Banner */}
      <div style={{
        height: '115px',
        width: '100%',
        background:
          mysteryCase.difficulty === 'HARD'
            ? 'linear-gradient(135deg, #240914 0%, #3b0d1e 50%, #1a1008 100%)'
            : mysteryCase.difficulty === 'MEDIUM'
            ? 'linear-gradient(135deg, #1a0c26 0%, #2e1026 50%, #0d1626 100%)'
            : 'linear-gradient(135deg, #061c24 0%, #0d2b36 50%, #111827 100%)',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid var(--glass-border)'
      }}>
        <svg viewBox="0 0 340 110" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
          <circle cx="80" cy="55" r="45" fill="#7C5CFF" opacity="0.3" filter="blur(20px)" />
          <circle cx="260" cy="55" r="45" fill="#FF5CA8" opacity="0.25" filter="blur(20px)" />
          {/* Fingerprint contour */}
          <path d="M 40 50 A 25 25 0 0 1 90 50 A 25 25 0 0 1 40 50 M 46 50 A 19 19 0 0 1 84 50" fill="none" stroke="#22D3EE" strokeWidth="2" opacity="0.4" />
          {/* USB Hologram */}
          <rect x="220" y="35" width="55" height="28" rx="6" fill="#18133b" stroke="#FF5CA8" strokeWidth="2" opacity="0.8" />
          <rect x="275" y="41" width="16" height="16" rx="2" fill="#94a3b8" />
          <circle cx="235" cy="49" r="3" fill="#22D3EE" />
        </svg>

        {/* Diagonal Crime Tape Badge */}
        <div style={{
          position: 'absolute',
          top: '12px',
          right: '-25px',
          transform: 'rotate(20deg)',
          backgroundColor: '#FBBF24',
          color: '#0B092B',
          fontFamily: 'var(--font-heading)',
          fontWeight: 900,
          fontSize: '0.65rem',
          letterSpacing: '0.15em',
          padding: '0.2rem 2rem',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
          userSelect: 'none'
        }}>
          CRIME DOSSIER
        </div>

        {/* Case Number Badge */}
        <div style={{
          position: 'absolute',
          bottom: '10px',
          left: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <span style={{
            fontFamily: 'var(--font-tech)',
            fontSize: '0.85rem',
            color: 'var(--cyan)',
            letterSpacing: '0.1em',
            fontWeight: 800,
            textShadow: '0 0 10px var(--cyan-glow)'
          }}>
            {mysteryCase.caseNumber}
          </span>
          {getDifficultyBadge(mysteryCase.difficulty)}
        </div>
      </div>

      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        {/* Status & Length Pace Chip */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', gap: '0.4rem', flexWrap: 'wrap' }}>
          <span style={{
            fontSize: '0.72rem',
            fontFamily: 'var(--font-tech)',
            color: mysteryCase.difficulty === 'HARD' ? 'var(--coral)' : mysteryCase.difficulty === 'MEDIUM' ? 'var(--amber)' : 'var(--emerald)',
            fontWeight: 700
          }}>
            {mysteryCase.difficulty === 'HARD'
              ? '🔥 LARGE • 5 SCENES • 3 LOCKS'
              : mysteryCase.difficulty === 'MEDIUM'
              ? '🔍 MEDIUM • 3 SCENES • 2 LOCKS'
              : '⚡ QUICK • 2 SCENES • 1 LOCK'}
          </span>
          {getStatusChip(mysteryCase.playerStatus)}
        </div>

        {/* Case Title */}
        <h3 style={{
          fontSize: '1.35rem',
          marginBottom: '0.75rem',
          color: '#FFFFFF',
          lineHeight: 1.3
        }}>
          {mysteryCase.title}
        </h3>

        {/* Description */}
        <p style={{
          color: 'var(--text-muted)',
          fontSize: '0.9rem',
          lineHeight: 1.5,
          marginBottom: '1.5rem',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {mysteryCase.description}
        </p>

        {/* Action Footer */}
        <div style={{
          marginTop: 'auto',
          paddingTop: '1rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          {mysteryCase.playerStatus === 'NOT_STARTED' && (
            <button
              onClick={() => handleAction(onStartOrResume, mysteryCase.id)}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              <Play size={16} fill="currentColor" />
              Accept Case (Begin Investigation)
            </button>
          )}

          {mysteryCase.playerStatus === 'IN_PROGRESS' && (
            <button
              onClick={() => handleAction(onStartOrResume, mysteryCase.id)}
              className="btn btn-accent"
              style={{ width: '100%' }}
            >
              <RotateCcw size={16} />
              Resume Investigation Board
            </button>
          )}

          {mysteryCase.playerStatus === 'COMPLETED' && (
            <button
              onClick={() => handleAction(onViewResult, mysteryCase.latestInvestigationId || mysteryCase.activeInvestigationId)}
              className="btn btn-secondary"
              style={{ width: '100%', borderColor: 'rgba(52, 211, 153, 0.4)', color: 'var(--emerald)' }}
            >
              <Award size={16} />
              Review Case Verdict
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
