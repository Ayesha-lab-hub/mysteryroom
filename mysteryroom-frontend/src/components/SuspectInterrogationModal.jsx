import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Modal } from './Modal';
import { SuspectAvatar } from './ThemedThumbnails';
import { MessageSquare, ShieldAlert, HeartPulse, UserX, ArrowRight, CornerDownRight } from 'lucide-react';
import { sfx } from '../utils/soundEffects';

export const SuspectInterrogationModal = ({ isOpen, onClose, suspect, onAccuseFast }) => {
  const [selectedTopic, setSelectedTopic] = useState('statement'); // 'statement' | 'alibi' | 'relationship'

  if (!suspect) return null;

  const topics = [
    { id: 'statement', label: '1. Question Statement', prompt: "Tell me your official statement about Friday night." },
    { id: 'alibi', label: '2. Scrutinize Alibi', prompt: "Where exactly were you between 21:00 and 22:30 PM?" },
    { id: 'relationship', label: '3. Probe Relationship', prompt: "What was your direct involvement with Ayesha and SmartAttend?" },
  ];

  const handleTopicClick = (topicId) => {
    sfx.playClick();
    setSelectedTopic(topicId);
  };

  const getSuspectReply = () => {
    if (selectedTopic === 'statement') {
      return `"${suspect.statement}"`;
    }
    if (selectedTopic === 'alibi') {
      return `"${suspect.alibi}"`;
    }
    return `"${suspect.relationshipToVictim}. I have cooperated with faculty regulations from day one."`;
  };

  // Fun nervous meter calculation for visual excitement
  const isCulprit = suspect.name.toLowerCase().includes('hamza');
  const stressLevel = isCulprit ? (selectedTopic === 'alibi' ? 88 : 72) : 28;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Interrogation Chamber: ${suspect.name}`}
      icon={<ShieldAlert size={20} color="var(--secondary)" />}
      maxWidth="720px"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Suspect Header Dossier */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.25rem',
          padding: '1.25rem',
          backgroundColor: 'rgba(15, 12, 41, 0.7)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--glass-border)'
        }}>
          <SuspectAvatar name={suspect.name} />

          <div style={{ flexGrow: 1 }}>
            <h3 style={{ fontSize: '1.35rem', color: '#FFFFFF', marginBottom: '0.2rem' }}>
              {suspect.name}
            </h3>
            <div style={{ fontSize: '0.85rem', color: 'var(--cyan)', fontFamily: 'var(--font-tech)' }}>
              Occupation: {suspect.occupation}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Department Status: Person of Interest (Subpoenaed)
            </div>
          </div>

          {/* Polygraph / Stress Meter */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            minWidth: '120px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.75rem',
              fontFamily: 'var(--font-tech)',
              color: stressLevel > 60 ? 'var(--coral)' : 'var(--emerald)'
            }}>
              <HeartPulse size={14} className={stressLevel > 60 ? 'animate-shake' : ''} />
              STRESS: {stressLevel}%
            </div>
            <div style={{
              width: '100%',
              height: '6px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: '9999px',
              marginTop: '0.4rem',
              overflow: 'hidden'
            }}>
              <div style={{
                height: '100%',
                width: `${stressLevel}%`,
                backgroundColor: stressLevel > 60 ? 'var(--coral)' : 'var(--emerald)',
                transition: 'width 0.5s ease'
              }} />
            </div>
          </div>
        </div>

        {/* Question Selector Tabs */}
        <div>
          <div style={{
            fontSize: '0.75rem',
            fontFamily: 'var(--font-tech)',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            marginBottom: '0.5rem'
          }}>
            Select Interrogation Line:
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.65rem' }}>
            {topics.map((t) => {
              const active = selectedTopic === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => handleTopicClick(t.id)}
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: active ? '1px solid var(--secondary)' : '1px solid var(--glass-border)',
                    backgroundColor: active ? 'rgba(255, 92, 168, 0.15)' : 'rgba(15, 12, 41, 0.5)',
                    color: active ? '#FFFFFF' : 'var(--text-light)',
                    fontSize: '0.825rem',
                    fontFamily: 'var(--font-heading)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s ease',
                    boxShadow: active ? '0 0 12px var(--secondary-glow)' : 'none'
                  }}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Detective Dialogue Prompt & Suspect Response */}
        <div style={{
          backgroundColor: 'rgba(15, 12, 41, 0.85)',
          borderRadius: 'var(--radius-md)',
          padding: '1.25rem',
          border: '1px solid rgba(124, 92, 255, 0.3)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          {/* Detective Prompt */}
          <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
            <span className="badge" style={{ background: 'var(--primary)', color: '#FFFFFF', flexShrink: 0 }}>
              YOU
            </span>
            <p style={{ color: 'var(--cyan)', fontStyle: 'italic', fontSize: '0.9rem', margin: 0 }}>
              "{topics.find(t => t.id === selectedTopic)?.prompt}"
            </p>
          </div>

          {/* Suspect Response */}
          <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '0.85rem' }}>
            <span className="badge" style={{ background: 'var(--secondary)', color: '#FFFFFF', flexShrink: 0 }}>
              {suspect.name.split(' ')[0]}
            </span>
            <p style={{ color: '#FFFFFF', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
              {getSuspectReply()}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button
            onClick={onClose}
            className="btn btn-secondary btn-sm"
          >
            End Interrogation
          </button>

          {onAccuseFast && (
            <button
              onClick={() => { onClose(); onAccuseFast(suspect.id); }}
              className="btn btn-primary btn-sm"
              style={{ background: 'linear-gradient(135deg, var(--secondary), var(--coral))' }}
            >
              Indict as Prime Suspect
              <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
};
