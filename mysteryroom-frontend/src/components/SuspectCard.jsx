import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SuspectAvatar } from './ThemedThumbnails';
import { SuspectInterrogationModal } from './SuspectInterrogationModal';
import { MessageSquareQuote, Clock, Briefcase, MessagesSquare, Check } from 'lucide-react';
import { sfx } from '../utils/soundEffects';

export const SuspectCard = ({
  suspect,
  isSelectable = false,
  isSelected = false,
  onSelect,
  onAccuseFast
}) => {
  const [interrogateOpen, setInterrogateOpen] = useState(false);

  const handleCardClick = () => {
    if (isSelectable && onSelect) {
      sfx.playClick();
      onSelect(suspect.id);
    }
  };

  const handleOpenInterrogation = (e) => {
    e.stopPropagation();
    sfx.playClick();
    setInterrogateOpen(true);
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -5 }}
        onClick={handleCardClick}
        className="glass-card"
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
          <SuspectAvatar name={suspect.name} />

          <div style={{ flexGrow: 1 }}>
            <h4 style={{ fontSize: '1.2rem', color: '#FFFFFF', marginBottom: '0.2rem' }}>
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
              width: '26px',
              height: '26px',
              borderRadius: '50%',
              border: `2px solid ${isSelected ? 'var(--secondary)' : 'rgba(255, 255, 255, 0.3)'}`,
              backgroundColor: isSelected ? 'var(--secondary)' : 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF'
            }}>
              {isSelected && <Check size={16} strokeWidth={3} />}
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

        {/* Action Button: Interrogate */}
        {!isSelectable && (
          <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
            <button
              type="button"
              onClick={handleOpenInterrogation}
              className="btn btn-secondary btn-sm"
              style={{
                width: '100%',
                borderColor: 'rgba(124, 92, 255, 0.4)',
                backgroundColor: 'rgba(124, 92, 255, 0.1)',
                gap: '0.5rem'
              }}
            >
              <MessagesSquare size={15} color="var(--cyan)" />
              <span>Interrogate Suspect in Chamber</span>
            </button>
          </div>
        )}
      </motion.div>

      {/* Interrogation Modal */}
      <SuspectInterrogationModal
        isOpen={interrogateOpen}
        onClose={() => setInterrogateOpen(false)}
        suspect={suspect}
        onAccuseFast={onAccuseFast}
      />
    </>
  );
};
