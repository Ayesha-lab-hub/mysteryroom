import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Modal } from './Modal';
import {
  ShieldAlert,
  Unlock,
  Delete,
  Terminal,
  Cpu,
  Lightbulb,
  RotateCcw,
  CheckCircle2,
  KeyRound,
  Sparkles
} from 'lucide-react';
import toast from 'react-hot-toast';
import { sfx } from '../utils/soundEffects';

export const PuzzleMiniGameModal = ({ isOpen, onClose, puzzle, onSolve }) => {
  const [inputVal, setInputVal] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [shake, setShake] = useState(false);
  const [errorBanner, setErrorBanner] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [unlockedSuccess, setUnlockedSuccess] = useState(false);

  const isKeypadMode = puzzle?.type === 'CODE';

  useEffect(() => {
    if (isOpen) {
      setInputVal('');
      setErrorBanner('');
      setUnlockedSuccess(false);
    }
  }, [isOpen, puzzle?.id]);

  // Smart token chips for PASSWORD / CIPHER hacking terminal (plus decoys so player actually solves it)
  const cipherTokens = useMemo(() => {
    if (!puzzle || isKeypadMode) return [];
    const titleLower = (puzzle.title || '').toLowerCase();
    const qLower = (puzzle.question || '').toLowerCase();

    if (titleLower.includes('mailbox') || qLower.includes('pet')) {
      return ['falcon', 'hawk', '2024', '2025', 'ayesha', 'lab3', 'admin', 'eagle'];
    }
    if (titleLower.includes('locker') || qLower.includes('breaker')) {
      return ['breaker', 'blackout', '4', '2', 'vault', 'zayn', 'override', 'root'];
    }
    if (titleLower.includes('drone') || qLower.includes('phantom')) {
      return ['phantom', '91', 'vault', '73', 'drone', 'tariq', 'dean', '04'];
    }

    // Fallback generic tokens extracted from question keywords
    const words = `${puzzle.title} ${puzzle.hint || ''}`
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3 && w.length <= 10);
    return Array.from(new Set([...words.slice(0, 6), '2024', 'access', 'root'])).slice(0, 8);
  }, [puzzle, isKeypadMode]);

  // Keyboard support for keypad mode
  useEffect(() => {
    if (!isOpen || !isKeypadMode || unlockedSuccess) return;
    const handleKey = (e) => {
      if (/^[0-9]$/.test(e.key)) {
        handleKeypadPress(e.key);
      } else if (e.key === 'Backspace') {
        handleKeypadPress('DEL');
      } else if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'Enter' && inputVal.length > 0) {
        handleExecuteUnlock();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, isKeypadMode, inputVal, unlockedSuccess]);

  if (!puzzle) return null;

  const handleKeypadPress = (key) => {
    if (submitting || unlockedSuccess) return;
    setErrorBanner('');
    sfx.playKeypadTone(key);

    if (key === 'CLR') {
      setInputVal('');
      return;
    }
    if (key === 'DEL') {
      setInputVal((prev) => prev.slice(0, -1));
      return;
    }
    setInputVal((prev) => (prev.length < 6 ? prev + key : prev));
  };

  const handleTokenClick = (token) => {
    if (submitting || unlockedSuccess) return;
    setErrorBanner('');
    sfx.playKeystroke();
    setInputVal((prev) => prev + token);
  };

  const handleExecuteUnlock = async (e) => {
    if (e) e.preventDefault();
    const trimmed = inputVal.trim();
    if (!trimmed || submitting || unlockedSuccess) return;

    setSubmitting(true);
    setErrorBanner('');
    try {
      const result = await onSolve(puzzle.id, trimmed);
      if (result.correct) {
        setUnlockedSuccess(true);
        sfx.playPuzzleSuccess();
        toast.success(result.message || 'Security breach successful!');
        setTimeout(() => {
          onClose();
        }, 1250);
      } else {
        sfx.playError();
        setShake(true);
        setErrorBanner(result.message || 'ACCESS DENIED // INVALID CREDENTIALS');
        setTimeout(() => setShake(false), 500);
      }
    } catch (err) {
      sfx.playError();
      setShake(true);
      setErrorBanner(err.response?.data?.message || 'TERMINAL ERROR // RETRY');
      setTimeout(() => setShake(false), 500);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isKeypadMode ? `Hardware Keypad: ${puzzle.title}` : `Cyber Terminal: ${puzzle.title}`}
      icon={isKeypadMode ? <KeyRound size={20} color="var(--cyan)" /> : <Terminal size={20} color="var(--emerald)" />}
      maxWidth="540px"
    >
      <div className={shake ? 'animate-shake' : ''} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
        {/* Brief Objective Banner (Short & Punchy) */}
        <div style={{
          padding: '0.85rem 1rem',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(15, 12, 41, 0.75)',
          border: '1px solid var(--glass-border)',
          fontSize: '0.875rem',
          color: 'var(--text-light)',
          lineHeight: 1.5
        }}>
          <div style={{
            fontSize: '0.72rem',
            fontFamily: 'var(--font-tech)',
            color: 'var(--cyan)',
            letterSpacing: '0.08em',
            marginBottom: '0.25rem'
          }}>
            SECURITY TARGET
          </div>
          {puzzle.question}
        </div>

        {/* ===================================================== */}
        {/* MINI-GAME 1: INTERACTIVE DIGITAL KEYPAD (CODE LOCKS)  */}
        {/* ===================================================== */}
        {isKeypadMode ? (
          <div style={{
            background: 'linear-gradient(145deg, #0b1024, #141a36)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.35rem',
            border: unlockedSuccess
              ? '2px solid var(--emerald)'
              : errorBanner
              ? '2px solid var(--rose)'
              : '2px solid rgba(34, 211, 238, 0.35)',
            boxShadow: unlockedSuccess
              ? '0 0 35px rgba(52, 211, 153, 0.45)'
              : 'inset 0 0 24px rgba(0, 0, 0, 0.7)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            {/* 4-Slot LED Readout */}
            <div style={{
              backgroundColor: '#040814',
              border: '1px solid rgba(34, 211, 238, 0.3)',
              borderRadius: 'var(--radius-md)',
              padding: '0.9rem 1rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <div style={{
                fontSize: '0.7rem',
                fontFamily: 'var(--font-tech)',
                color: unlockedSuccess ? 'var(--emerald)' : errorBanner ? 'var(--rose)' : 'var(--cyan)',
                letterSpacing: '0.15em',
                fontWeight: 700
              }}>
                {unlockedSuccess
                  ? '✓ SYSTEM UNLOCKED'
                  : errorBanner
                  ? '✕ ACCESS DENIED'
                  : 'ENTER SECURITY PIN'}
              </div>

              <div style={{ display: 'flex', gap: '0.65rem', justifyContent: 'center' }}>
                {[0, 1, 2, 3].map((idx) => {
                  const char = inputVal[idx];
                  return (
                    <motion.div
                      key={idx}
                      animate={{ scale: char ? [1.15, 1] : 1 }}
                      style={{
                        width: '46px',
                        height: '56px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        border: unlockedSuccess
                          ? '2px solid var(--emerald)'
                          : char
                          ? '2px solid var(--cyan)'
                          : '1px solid rgba(255, 255, 255, 0.14)',
                        boxShadow: char ? '0 0 14px rgba(34, 211, 238, 0.35)' : 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.65rem',
                        fontWeight: 800,
                        color: unlockedSuccess ? 'var(--emerald)' : '#FFFFFF'
                      }}
                    >
                      {char || '•'}
                    </motion.div>
                  );
                })}
                {inputVal.length > 4 && (
                  <div style={{
                    padding: '0 0.6rem',
                    height: '56px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(34, 211, 238, 0.12)',
                    border: '2px solid var(--cyan)',
                    display: 'flex',
                    alignItems: 'center',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.4rem',
                    color: '#FFFFFF'
                  }}>
                    {inputVal.slice(4)}
                  </div>
                )}
              </div>
            </div>

            {/* Tactile 3x4 Number Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '0.65rem',
              maxWidth: '300px',
              width: '100%',
              margin: '0 auto'
            }}>
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLR', '0', 'DEL'].map((key) => {
                const isAction = key === 'CLR' || key === 'DEL';
                return (
                  <motion.button
                    key={key}
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => handleKeypadPress(key)}
                    style={{
                      height: '52px',
                      borderRadius: '12px',
                      border: isAction
                        ? '1px solid rgba(251, 113, 133, 0.45)'
                        : '1px solid rgba(34, 211, 238, 0.35)',
                      background: isAction
                        ? 'rgba(251, 113, 133, 0.14)'
                        : 'rgba(30, 41, 59, 0.75)',
                      color: isAction ? 'var(--coral)' : '#FFFFFF',
                      fontFamily: 'var(--font-heading)',
                      fontSize: isAction ? '0.8rem' : '1.25rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.4)'
                    }}
                  >
                    {key === 'DEL' ? <Delete size={18} /> : key}
                  </motion.button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleExecuteUnlock}
              disabled={submitting || !inputVal || unlockedSuccess}
              className="btn btn-primary"
              style={{
                width: '100%',
                background: unlockedSuccess
                  ? 'linear-gradient(135deg, #10b981, #059669)'
                  : 'linear-gradient(135deg, var(--cyan), var(--primary))',
                gap: '0.5rem'
              }}
            >
              {unlockedSuccess ? (
                <>
                  <CheckCircle2 size={18} />
                  DECRYPTED! ACCESS GRANTED
                </>
              ) : submitting ? (
                'VERIFYING PIN...'
              ) : (
                <>
                  <Unlock size={18} />
                  UNLOCK HARDWARE LOCK
                </>
              )}
            </button>
          </div>
        ) : (
          /* ========================================================= */
          /* MINI-GAME 2: CYBER HACKING TERMINAL (TOKEN ASSEMBLY)      */
          /* ========================================================= */
          <form
            onSubmit={handleExecuteUnlock}
            style={{
              background: 'linear-gradient(160deg, #040d10 0%, #091522 100%)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.25rem',
              border: unlockedSuccess
                ? '2px solid var(--emerald)'
                : errorBanner
                ? '2px solid var(--rose)'
                : '2px solid rgba(52, 211, 153, 0.4)',
              boxShadow: 'inset 0 0 30px rgba(0, 0, 0, 0.85)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}
          >
            {/* Simulated Terminal Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.72rem',
              fontFamily: 'var(--font-tech)',
              color: 'var(--emerald)'
            }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Cpu size={14} />
                BRUTE-FORCE TOKEN CONSOLE
              </span>
              <span>PORT // SEC-SSH</span>
            </div>

            {/* Active Command Line Display */}
            <div style={{
              backgroundColor: '#02060c',
              border: '1px solid rgba(52, 211, 153, 0.35)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.75rem 0.9rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <span style={{ color: 'var(--emerald)', fontFamily: 'monospace', fontWeight: 700 }}>
                $&gt;
              </span>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => {
                  setErrorBanner('');
                  sfx.playKeystroke();
                  setInputVal(e.target.value);
                }}
                placeholder="Click fragments below or type passkey..."
                disabled={submitting || unlockedSuccess}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#34D399',
                  fontFamily: 'monospace',
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em'
                }}
              />
              {inputVal && !unlockedSuccess && (
                <button
                  type="button"
                  onClick={() => { sfx.playClick(); setInputVal(''); setErrorBanner(''); }}
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: 'none',
                    borderRadius: '6px',
                    color: 'var(--text-light)',
                    padding: '0.25rem 0.5rem',
                    fontSize: '0.72rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <RotateCcw size={12} /> Clear
                </button>
              )}
            </div>

            {/* Clickable Cipher Fragment Chips */}
            <div>
              <div style={{
                fontSize: '0.72rem',
                fontFamily: 'var(--font-tech)',
                color: 'var(--cyan)',
                marginBottom: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}>
                <Sparkles size={13} />
                INTERCEPTED MEMORY FRAGMENTS (CLICK TO APPEND):
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {cipherTokens.map((tok) => (
                  <motion.button
                    key={tok}
                    type="button"
                    whileHover={{ scale: 1.07, y: -2 }}
                    whileTap={{ scale: 0.93 }}
                    onClick={() => handleTokenClick(tok)}
                    style={{
                      padding: '0.45rem 0.8rem',
                      borderRadius: '8px',
                      border: '1px solid rgba(34, 211, 238, 0.4)',
                      background: 'rgba(34, 211, 238, 0.1)',
                      color: '#E2E8F0',
                      fontFamily: 'monospace',
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.4)'
                    }}
                  >
                    [{tok}]
                  </motion.button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || !inputVal.trim() || unlockedSuccess}
              className="btn btn-primary"
              style={{
                width: '100%',
                background: unlockedSuccess
                  ? 'linear-gradient(135deg, #10b981, #059669)'
                  : 'linear-gradient(135deg, #10b981, #0284c7)',
                gap: '0.5rem'
              }}
            >
              {unlockedSuccess ? (
                <>
                  <CheckCircle2 size={18} />
                  DECRYPTION COMPLETE!
                </>
              ) : submitting ? (
                'RUNNING PAYLOAD...'
              ) : (
                <>
                  <Terminal size={17} />
                  EXECUTE PAYLOAD BREACH
                </>
              )}
            </button>
          </form>
        )}

        {/* Error feedback banner inside terminal */}
        <AnimatePresence>
          {errorBanner && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{
                padding: '0.6rem 0.9rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(239, 68, 68, 0.16)',
                border: '1px solid var(--rose)',
                color: '#FCA5A5',
                fontSize: '0.82rem',
                fontFamily: 'var(--font-tech)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem'
              }}
            >
              <ShieldAlert size={16} color="var(--rose)" />
              {errorBanner}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hint Drawer */}
        {puzzle.hint && (
          <div>
            <button
              type="button"
              onClick={() => setShowHint(!showHint)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--amber)',
                fontSize: '0.82rem',
                fontFamily: 'var(--font-tech)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <Lightbulb size={15} />
              {showHint ? 'Hide Forensic Hint' : 'Need a Hint? Scan Whiteboard Notes'}
            </button>
            {showHint && (
              <div style={{
                marginTop: '0.45rem',
                padding: '0.75rem',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(251, 191, 36, 0.08)',
                border: '1px solid rgba(251, 191, 36, 0.3)',
                color: 'var(--amber)',
                fontSize: '0.83rem'
              }}>
                💡 {puzzle.hint}
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};
