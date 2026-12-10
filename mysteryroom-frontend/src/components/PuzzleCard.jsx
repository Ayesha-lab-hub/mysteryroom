import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Key, Lightbulb, CheckCircle2, Lock, Unlock, Terminal, KeyRound, Gamepad2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { sfx } from '../utils/soundEffects';
import { PuzzleMiniGameModal } from './PuzzleMiniGameModal';

export const PuzzleCard = ({ puzzle, onSolve }) => {
  const [answer, setAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [shake, setShake] = useState(false);
  const [miniGameOpen, setMiniGameOpen] = useState(false);

  const isKeypad = puzzle.type === 'CODE';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!answer.trim() || submitting || puzzle.solved) return;

    setSubmitting(true);
    try {
      const result = await onSolve(puzzle.id, answer.trim());
      if (result.correct) {
        sfx.playPuzzleSuccess();
        toast.success(result.message || 'Encryption cracked!');
        setAnswer('');
      } else {
        sfx.playError();
        setShake(true);
        setTimeout(() => setShake(false), 500);
        toast.error(result.message || 'Incorrect passcode. Try again!');
      }
    } catch (err) {
      sfx.playError();
      setShake(true);
      setTimeout(() => setShake(false), 500);
      const msg = err.response?.data?.message || 'Failed to submit answer';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className={`glass-card ${shake ? 'animate-shake' : ''}`}
      style={{
        padding: '1.75rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        border: puzzle.solved ? '1px solid rgba(52, 211, 153, 0.4)' : '1px solid var(--glass-border)',
        position: 'relative'
      }}
    >
      <div className="glass-card-glow" />

      <div>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1rem'
        }}>
          <span className="badge" style={{
            background: 'rgba(124, 92, 255, 0.15)',
            color: 'var(--primary)',
            border: '1px solid rgba(124, 92, 255, 0.35)'
          }}>
            <Key size={13} />
            {puzzle.type} CIPHER
          </span>

          {puzzle.solved ? (
            <span className="badge" style={{
              background: 'rgba(52, 211, 153, 0.15)',
              color: 'var(--emerald)',
              border: '1px solid rgba(52, 211, 153, 0.4)'
            }}>
              <CheckCircle2 size={13} />
              CRACKED
            </span>
          ) : (
            <span className="badge" style={{
              background: 'rgba(251, 113, 133, 0.15)',
              color: 'var(--coral)',
              border: '1px solid rgba(251, 113, 133, 0.4)'
            }}>
              <Lock size={13} />
              LOCKED
            </span>
          )}
        </div>

        {/* Puzzle Title */}
        <h4 style={{ fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '0.65rem' }}>
          {puzzle.title}
        </h4>

        {/* Question */}
        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
          {puzzle.question}
        </p>

        {/* Hint Accordion */}
        {puzzle.hint && (
          <div style={{ marginBottom: '1.25rem' }}>
            <button
              type="button"
              onClick={() => setShowHint(!showHint)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--amber)',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-tech)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.2rem 0',
                outline: 'none'
              }}
            >
              <Lightbulb size={15} />
              {showHint ? 'Hide Clue Hint' : 'Reveal Clue Hint'}
            </button>

            {showHint && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                style={{
                  marginTop: '0.5rem',
                  padding: '0.75rem 1rem',
                  backgroundColor: 'rgba(251, 191, 36, 0.08)',
                  border: '1px solid rgba(251, 191, 36, 0.25)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.85rem',
                  color: 'var(--amber)',
                  lineHeight: 1.5
                }}
              >
                💡 {puzzle.hint}
              </motion.div>
            )}
          </div>
        )}
      </div>

      {/* Interactive Hardware Mini-Game Launch or Solved State */}
      <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
        {puzzle.solved ? (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--emerald)',
            fontSize: '0.875rem',
            fontFamily: 'var(--font-tech)',
            padding: '0.5rem 0'
          }}>
            <Unlock size={18} />
            <span>Unlocked: {puzzle.unlockedEvidenceTitle || 'Hidden Evidence Dossier'}</span>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <button
              type="button"
              onClick={() => {
                sfx.playClick();
                setMiniGameOpen(true);
              }}
              className="btn btn-primary"
              style={{
                width: '100%',
                background: isKeypad
                  ? 'linear-gradient(135deg, var(--cyan), var(--primary))'
                  : 'linear-gradient(135deg, #10b981, #0284c7)',
                boxShadow: isKeypad
                  ? '0 4px 18px var(--cyan-glow)'
                  : '0 4px 18px rgba(16, 185, 129, 0.35)',
                gap: '0.55rem'
              }}
            >
              {isKeypad ? <KeyRound size={18} /> : <Terminal size={18} />}
              <span>{isKeypad ? 'Open Digital Keypad Lock' : 'Launch Cyber Hacker Terminal'}</span>
              <Gamepad2 size={16} />
            </button>

            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', opacity: 0.85 }}>
              <input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Or quick-enter code..."
                disabled={submitting}
                className="form-input"
                style={{ padding: '0.45rem 0.75rem', fontSize: '0.8rem' }}
              />
              <button
                type="submit"
                disabled={submitting || !answer.trim()}
                className="btn btn-secondary btn-sm"
                style={{ flexShrink: 0, padding: '0 0.9rem', fontSize: '0.78rem' }}
              >
                {submitting ? '...' : 'Unlock'}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Playable Hardware Mini-Game Modal */}
      <PuzzleMiniGameModal
        isOpen={miniGameOpen}
        onClose={() => setMiniGameOpen(false)}
        puzzle={puzzle}
        onSolve={onSolve}
      />
    </motion.div>
  );
};
