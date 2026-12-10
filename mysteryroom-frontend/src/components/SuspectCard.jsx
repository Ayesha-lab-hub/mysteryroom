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
  const [showTextNotes, setShowTextNotes] = useState(false);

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

        {/* Quick Alibi Summary Chip */}
        <div style={{
          backgroundColor: 'rgba(251, 191, 36, 0.08)',
          border: '1px solid rgba(251, 191, 36, 0.25)',
          borderRadius: 'var(--radius-sm)',
          padding: '0.55rem 0.75rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.45rem',
          fontSize: '0.78rem',
          color: '#FDE68A'
        }}>
          <Clock size={14} color="var(--amber)" style={{ flexShrink: 0 }} />
          <span style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {suspect.alibi}
          </span>
        </div>

        {/* Optional Collapsible Written Notes (keeps UI clean & non-texty!) */}
        {!isSelectable && (
          <div>
            <button
              type="button"
              onClick={() => setShowTextNotes(!showTextNotes)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                fontSize: '0.74rem',
                fontFamily: 'var(--font-tech)',
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              {showTextNotes ? 'Hide Written Transcript' : 'View Written Transcript'}
            </button>

            {showTextNotes && (
              <div style={{
                marginTop: '0.5rem',
                padding: '0.65rem',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(15, 12, 41, 0.6)',
                fontSize: '0.78rem',
                color: 'var(--text-light)',
                lineHeight: 1.45
              }}>
                <div><strong>Connection:</strong> {suspect.relationshipToVictim}</div>
                <div style={{ marginTop: '0.35rem', fontStyle: 'italic' }}>&ldquo;{suspect.statement}&rdquo;</div>
              </div>
            )}
          </div>
        )}

        {/* Action Button: Interrogate */}
        {!isSelectable && (
          <div style={{ marginTop: 'auto', paddingTop: '0.25rem' }}>
            <button
              type="button"
              onClick={handleOpenInterrogation}
              className="btn btn-primary btn-sm"
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                boxShadow: '0 4px 14px var(--primary-glow)',
                gap: '0.5rem'
              }}
            >
              <MessagesSquare size={15} />
              <span>Interrogate Live (Voice + Lie Detector)</span>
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
