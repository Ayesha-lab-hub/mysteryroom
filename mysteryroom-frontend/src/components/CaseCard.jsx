import React from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Award, ChevronRight, ShieldAlert } from 'lucide-react';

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

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="glass-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '1.75rem',
        position: 'relative',
      }}
    >
      <div className="glass-card-glow" />

      <div>
        {/* Top Header: Case Number & Status */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1rem'
        }}>
          <span style={{
            fontFamily: 'var(--font-tech)',
            fontSize: '0.85rem',
            color: 'var(--cyan)',
            letterSpacing: '0.1em',
            fontWeight: 700
          }}>
            {mysteryCase.caseNumber}
          </span>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {getDifficultyBadge(mysteryCase.difficulty)}
            {getStatusChip(mysteryCase.playerStatus)}
          </div>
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
      </div>

      {/* Action Footer */}
      <div style={{
        display: 'flex',
        gap: '0.75rem',
        marginTop: 'auto',
        paddingTop: '1rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)'
      }}>
        {mysteryCase.playerStatus === 'NOT_STARTED' && (
          <button
            onClick={() => onStartOrResume(mysteryCase.id)}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            <Play size={16} fill="currentColor" />
            Accept Case
          </button>
        )}

        {mysteryCase.playerStatus === 'IN_PROGRESS' && (
          <button
            onClick={() => onStartOrResume(mysteryCase.id)}
            className="btn btn-accent"
            style={{ width: '100%' }}
          >
            <RotateCcw size={16} />
            Resume Investigation
          </button>
        )}

        {mysteryCase.playerStatus === 'COMPLETED' && (
          <button
            onClick={() => onViewResult(mysteryCase.latestInvestigationId || mysteryCase.activeInvestigationId)}
            className="btn btn-secondary"
            style={{ width: '100%', borderColor: 'rgba(52, 211, 153, 0.4)', color: 'var(--emerald)' }}
          >
            <Award size={16} />
            View Outcome
          </button>
        )}
      </div>
    </motion.div>
  );
};
