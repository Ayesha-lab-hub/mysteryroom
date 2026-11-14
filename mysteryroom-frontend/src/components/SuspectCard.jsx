import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, MessageSquareQuote, Clock, Briefcase } from 'lucide-react';

export const SuspectCard = ({ suspect, isSelectable = false, isSelected = false, onSelect }) => {
  // Generate distinct initials and gradient
  const initials = suspect.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-card"
      onClick={isSelectable ? () => onSelect(suspect.id) : undefined}
      style={{
        padding: '1.5rem',
        cursor: isSelectable ? 'pointer' : 'default',
        border: isSelected
          ? '2px solid var(--secondary)'
          : '1px solid var(--glass-border)',
        boxShadow: isSelected
          ? '0 0 24px var(--secondary-glow)'
          : 'var(--glass-card-shadow)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        position: 'relative'
      }}
    >
      <div className="glass-card-glow" />

      {/* Header with Avatar and Basic Info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{
          width: '52px',
          height: '52px',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          fontFamily: 'var(--font-heading)',
          fontWeight: 900,
          fontSize: '1.2rem',
          boxShadow: '0 4px 14px var(--primary-glow)',
          flexShrink: 0
        }}>
          {initials}
        </div>

        <div style={{ flexGrow: 1 }}>
          <h4 style={{ fontSize: '1.15rem', color: '#FFFFFF', marginBottom: '0.2rem' }}>
            {suspect.name}
          </h4>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--cyan)',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-tech)'
          }}>
            <Briefcase size={14} />
            {suspect.occupation}
          </div>
        </div>

        {isSelectable && (
          <div style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            border: `2px solid ${isSelected ? 'var(--secondary)' : 'rgba(255, 255, 255, 0.3)'}`,
            backgroundColor: isSelected ? 'var(--secondary)' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {isSelected && <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#FFFFFF' }} />}
          </div>
        )}
      </div>

      {/* Relationship */}
      <div style={{
        fontSize: '0.8rem',
        color: 'var(--text-light)',
        background: 'rgba(255, 255, 255, 0.03)',
        padding: '0.5rem 0.75rem',
        borderRadius: 'var(--radius-sm)',
        borderLeft: '3px solid var(--primary)'
      }}>
        <strong style={{ color: '#FFFFFF' }}>Connection: </strong>
        {suspect.relationshipToVictim}
      </div>

      {/* Statement Bubble */}
      <div style={{
        backgroundColor: 'rgba(15, 12, 41, 0.5)',
        border: '1px solid rgba(255, 255, 255, 0.07)',
        borderRadius: 'var(--radius-md)',
        padding: '0.85rem 1rem',
        position: 'relative'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.75rem',
          color: 'var(--secondary)',
          fontFamily: 'var(--font-tech)',
          marginBottom: '0.35rem',
          textTransform: 'uppercase'
        }}>
          <MessageSquareQuote size={14} />
          Official Statement
        </div>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-main)', fontStyle: 'italic', lineHeight: 1.5 }}>
          "{suspect.statement}"
        </p>
      </div>

      {/* Alibi Comparison Box */}
      <div style={{
        backgroundColor: 'rgba(251, 191, 36, 0.06)',
        border: '1px solid rgba(251, 191, 36, 0.25)',
        borderRadius: 'var(--radius-md)',
        padding: '0.85rem 1rem'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.75rem',
          color: 'var(--amber)',
          fontFamily: 'var(--font-tech)',
          marginBottom: '0.35rem',
          textTransform: 'uppercase'
        }}>
          <Clock size={14} />
          Claimed Alibi
        </div>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', lineHeight: 1.5 }}>
          {suspect.alibi}
        </p>
      </div>
    </motion.div>
  );
};
