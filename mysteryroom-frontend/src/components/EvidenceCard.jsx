import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  MessageSquare,
  Receipt,
  KeyRound,
  StickyNote,
  Video,
  Camera,
  Lock,
  ExternalLink,
  Check
} from 'lucide-react';
import { Modal } from './Modal';

export const EvidenceCard = ({
  evidence,
  isLocked = false,
  lockedByPuzzleTitle,
  isSelectable = false,
  isSelected = false,
  onSelect
}) => {
  const [modalOpen, setModalOpen] = useState(false);

  const getEvidenceIcon = (type) => {
    switch (type) {
      case 'ACCESS_LOG':
        return <KeyRound size={18} />;
      case 'CCTV':
        return <Video size={18} />;
      case 'RECEIPT':
        return <Receipt size={18} />;
      case 'MESSAGE':
        return <MessageSquare size={18} />;
      case 'NOTE':
        return <StickyNote size={18} />;
      case 'DOCUMENT':
        return <FileText size={18} />;
      case 'PHOTO':
        return <Camera size={18} />;
      default:
        return <FileText size={18} />;
    }
  };

  const handleCardClick = () => {
    if (isLocked) return;
    if (isSelectable && onSelect) {
      onSelect(evidence.id);
    } else {
      setModalOpen(true);
    }
  };

  if (isLocked) {
    return (
      <div
        className="glass-card"
        style={{
          padding: '1.75rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          filter: 'grayscale(0.6)',
          border: '1px dashed rgba(255, 255, 255, 0.2)',
          minHeight: '200px',
          background: 'rgba(15, 12, 41, 0.75)'
        }}
      >
        <div style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          backgroundColor: 'rgba(251, 113, 133, 0.15)',
          border: '1px solid rgba(251, 113, 133, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--coral)',
          marginBottom: '1rem'
        }}>
          <Lock size={22} />
        </div>
        <h4 style={{ fontSize: '1.05rem', color: 'var(--text-light)', marginBottom: '0.4rem' }}>
          Classified Clue Locked
        </h4>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Solve the {lockedByPuzzleTitle ? `"${lockedByPuzzleTitle}"` : 'linked puzzle'} to decrypt this evidence.
        </p>
      </div>
    );
  }

  return (
    <>
      <motion.div
        whileHover={{ y: -4 }}
        onClick={handleCardClick}
        className="glass-card"
        style={{
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          cursor: 'pointer',
          border: isSelected ? '2px solid var(--secondary)' : '1px solid var(--glass-border)',
          boxShadow: isSelected ? '0 0 20px var(--secondary-glow)' : 'var(--glass-card-shadow)',
          position: 'relative'
        }}
      >
        <div className="glass-card-glow" />

        <div>
          {/* Header with Type & Selection */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '0.85rem'
          }}>
            <span className={`badge evidence-type-${evidence.type}`}>
              {getEvidenceIcon(evidence.type)}
              {evidence.type}
            </span>

            {isSelectable ? (
              <div style={{
                width: '22px',
                height: '22px',
                borderRadius: '6px',
                border: `2px solid ${isSelected ? 'var(--secondary)' : 'rgba(255, 255, 255, 0.3)'}`,
                backgroundColor: isSelected ? 'var(--secondary)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF'
              }}>
                {isSelected && <Check size={14} strokeWidth={3} />}
              </div>
            ) : (
              <span style={{ color: 'var(--cyan)', opacity: 0.8 }}>
                <ExternalLink size={16} />
              </span>
            )}
          </div>

          {/* Title */}
          <h4 style={{ fontSize: '1.15rem', color: '#FFFFFF', marginBottom: '0.5rem' }}>
            {evidence.title}
          </h4>

          {/* Location tag */}
          {evidence.locationName && (
            <div style={{
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              marginBottom: '0.75rem',
              fontFamily: 'var(--font-tech)'
            }}>
              Found at: <span style={{ color: 'var(--text-light)' }}>{evidence.locationName}</span>
            </div>
          )}

          {/* Content snippet */}
          <p style={{
            color: 'var(--text-light)',
            fontSize: '0.85rem',
            lineHeight: 1.5,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {evidence.content}
          </p>
        </div>

        {!isSelectable && (
          <div style={{
            marginTop: '1rem',
            paddingTop: '0.75rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            fontSize: '0.75rem',
            color: 'var(--cyan)',
            fontFamily: 'var(--font-tech)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem'
          }}>
            <span>Click to inspect forensic record</span>
          </div>
        )}
      </motion.div>

      {/* Full Detail Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={evidence.title}
        icon={getEvidenceIcon(evidence.type)}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span className={`badge evidence-type-${evidence.type}`}>
              {getEvidenceIcon(evidence.type)}
              {evidence.type}
            </span>
            {evidence.locationName && (
              <span className="badge" style={{ background: 'rgba(255, 255, 255, 0.08)', color: 'var(--text-light)' }}>
                📍 {evidence.locationName}
              </span>
            )}
          </div>

          <div style={{
            backgroundColor: 'rgba(15, 12, 41, 0.7)',
            padding: '1.25rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--glass-border)',
            fontFamily: 'var(--font-body)',
            fontSize: '0.95rem',
            color: '#FFFFFF',
            lineHeight: 1.7,
            whiteSpace: 'pre-wrap'
          }}>
            {evidence.content}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              onClick={() => setModalOpen(false)}
              className="btn btn-primary btn-sm"
            >
              Close Dossier
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
