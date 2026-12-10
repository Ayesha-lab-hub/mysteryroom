import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Modal } from './Modal';
import { SuspectAvatar } from './ThemedThumbnails';
import {
  ShieldAlert,
  HeartPulse,
  ArrowRight,
  Zap,
  Volume2,
  VolumeX,
  RotateCcw
} from 'lucide-react';
import { sfx } from '../utils/soundEffects';

export const SuspectInterrogationModal = ({ isOpen, onClose, suspect, onAccuseFast }) => {
  const [selectedTopic, setSelectedTopic] = useState('statement'); // 'statement' | 'alibi' | 'relationship' | 'confront'
  const [isConfronted, setIsConfronted] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [typedCount, setTypedCount] = useState(0);

  const isHamza = suspect?.name?.toLowerCase().includes('hamza');
  const isZayn = suspect?.name?.toLowerCase().includes('zayn');
  const isTariq = suspect?.name?.toLowerCase().includes('tariq');
  const isCulprit = Boolean(isHamza || isZayn || isTariq);

  const getSuspectReply = () => {
    if (!suspect) return '';
    if (isConfronted) {
      if (isHamza) {
        return `"W-What?! Where did you get that door log and café receipt?! I... I only went there to get coffee! You can't prove I took that USB drive! I swear I was just... (sweating intensely)"`;
      }
      if (isZayn) {
        return `"W-Wait! That breaker log?! How did you pull my override keycard timestamp?! And my home ISP traffic... That's private! Look, I can explain... (hands trembling)"`;
      }
      if (isTariq) {
        return `"N-No! How did you trace SUV #04 and my biometric thumbprint on the camera loop console?! I deserved that Director promotion! Zoya was just an easy target... (panicking)"`;
      }
      return `"I assure you, Detective, every detail of my statement is true. Check the university records yourself."`;
    }

    if (selectedTopic === 'statement') {
      return `"${suspect.statement}"`;
    }
    if (selectedTopic === 'alibi') {
      return `"${suspect.alibi}"`;
    }
    return `"${suspect.relationshipToVictim}. I have cooperated with faculty regulations from day one."`;
  };

  const fullReply = getSuspectReply();

  // Reset on open & clean up speech on close
  useEffect(() => {
    if (isOpen && suspect) {
      sfx.playHeartbeat(false);
      setIsConfronted(false);
      setSelectedTopic('statement');
    } else {
      sfx.stopSpeaking();
      setIsSpeaking(false);
    }
    return () => {
      sfx.stopSpeaking();
    };
  }, [isOpen, suspect?.id]);

  // Typewriter text reveal + automatic spoken voice acting
  useEffect(() => {
    if (!isOpen || !fullReply) return;
    setTypedCount(0);

    const interval = setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= fullReply.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 3;
      });
    }, 22);

    if (voiceEnabled) {
      sfx.speak(
        fullReply,
        suspect?.name || '',
        () => setIsSpeaking(true),
        () => setIsSpeaking(false)
      );
    } else {
      sfx.stopSpeaking();
      setIsSpeaking(false);
    }

    return () => clearInterval(interval);
  }, [isOpen, selectedTopic, isConfronted, voiceEnabled, suspect?.id]);

  // Clickable suspicious lie phrases (Ace Attorney style press!)
  const suspiciousPhrases = useMemo(
    () => [
      '6 PM sharp',
      'straight home to sleep',
      '6:30 PM',
      'stream movies on Netflix all night',
      'before 11 PM',
      '11:30 PM until Sunday morning',
      'south gate all night',
      'south perimeter outside the building'
    ],
    []
  );

  if (!suspect) return null;

  // Heart rate & stress calculations
  let stressLevel = 28;
  let bpm = 72;

  if (isCulprit) {
    if (isConfronted) {
      stressLevel = 96;
      bpm = 168;
    } else if (selectedTopic === 'alibi') {
      stressLevel = 84;
      bpm = 138;
    } else {
      stressLevel = 68;
      bpm = 110;
    }
  } else {
    stressLevel = 32;
    bpm = 74;
  }

  const moodTag = isCulprit
    ? isConfronted
      ? { emoji: '😱', label: 'CORNERED', color: 'var(--rose)' }
      : selectedTopic === 'alibi'
      ? { emoji: '😰', label: 'DEFENSIVE', color: 'var(--amber)' }
      : { emoji: '😏', label: 'GUARDED', color: 'var(--cyan)' }
    : { emoji: '😐', label: 'COOPERATIVE', color: 'var(--emerald)' };

  const topics = [
    { id: 'statement', label: '1. Question Statement', prompt: "Tell me your official statement for the night of the incident." },
    { id: 'alibi', label: '2. Scrutinize Alibi', prompt: "Where exactly were you between the critical hours of the crime?" },
    { id: 'relationship', label: '3. Probe Relationship', prompt: "What was your direct involvement with the targeted system/project?" },
  ];

  const handleTopicClick = (topicId) => {
    sfx.playClick();
    setIsConfronted(false);
    setSelectedTopic(topicId);
    sfx.playHeartbeat(stressLevel > 70);
  };

  const handleConfrontClick = () => {
    sfx.playContradiction();
    setIsConfronted(true);
    setSelectedTopic('confront');
    sfx.playHeartbeat(true);
  };

  // Render typewriter text with clickable suspicious lie keywords
  const renderHighlightedText = () => {
    const visible = fullReply.slice(0, typedCount);
    if (isConfronted || typedCount < fullReply.length) {
      return visible;
    }

    for (const phrase of suspiciousPhrases) {
      const idx = visible.toLowerCase().indexOf(phrase.toLowerCase());
      if (idx !== -1) {
        const before = visible.slice(0, idx);
        const match = visible.slice(idx, idx + phrase.length);
        const after = visible.slice(idx + phrase.length);
        return (
          <>
            {before}
            <span
              onClick={handleConfrontClick}
              title="Click to challenge this claim!"
              style={{
                color: '#FBBF24',
                borderBottom: '2px dashed #EF4444',
                backgroundColor: 'rgba(239, 68, 68, 0.16)',
                padding: '0 4px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 700
              }}
            >
              {match} ⚡
            </span>
            {after}
          </>
        );
      }
    }
    return visible;
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Interrogation Chamber: ${suspect.name}`}
      icon={<ShieldAlert size={20} color="var(--secondary)" />}
      maxWidth="750px"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {/* Suspect Header Dossier + Animated Lie Detector */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.25rem',
          padding: '1.25rem',
          backgroundColor: isConfronted ? 'rgba(69, 10, 10, 0.65)' : 'rgba(15, 12, 41, 0.75)',
          borderRadius: 'var(--radius-md)',
          border: isConfronted ? '2px solid var(--rose)' : '1px solid var(--glass-border)',
          transition: 'all 0.4s ease',
          boxShadow: isConfronted ? '0 0 30px rgba(239, 68, 68, 0.4)' : 'none',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Avatar with dripping sweat drop animation */}
          <div style={{ position: 'relative' }}>
            <SuspectAvatar name={suspect.name} />
            {stressLevel > 75 && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: [0, 1, 0], y: [0, 12, 24] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-6px',
                  fontSize: '1.4rem',
                  pointerEvents: 'none'
                }}
              >
                💧
              </motion.div>
            )}
          </div>

          <div style={{ flexGrow: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem', flexWrap: 'wrap' }}>
              <h3 style={{ fontSize: '1.35rem', color: '#FFFFFF', margin: 0 }}>
                {suspect.name}
              </h3>
              <span className="badge" style={{
                background: `${moodTag.color}25`,
                color: moodTag.color,
                border: `1px solid ${moodTag.color}66`,
                fontSize: '0.7rem'
              }}>
                {moodTag.emoji} {moodTag.label}
              </span>
              {stressLevel > 80 && (
                <span className="badge" style={{ background: 'var(--rose)', color: '#fff', fontSize: '0.7rem' }}>
                  PANIC STATE
                </span>
              )}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--cyan)', fontFamily: 'var(--font-tech)' }}>
              Occupation: {suspect.occupation}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.35rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setVoiceEnabled((v) => !v)}
                style={{
                  background: voiceEnabled ? 'rgba(52, 211, 153, 0.14)' : 'rgba(255,255,255,0.06)',
                  border: voiceEnabled ? '1px solid var(--emerald)' : '1px solid var(--glass-border)',
                  color: voiceEnabled ? 'var(--emerald)' : 'var(--text-muted)',
                  borderRadius: '9999px',
                  padding: '0.2rem 0.65rem',
                  fontSize: '0.72rem',
                  fontFamily: 'var(--font-tech)',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                {voiceEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
                {voiceEnabled ? 'Voice Acting: ON' : 'Voice Acting: MUTED'}
              </button>

              {voiceEnabled && (
                <button
                  type="button"
                  onClick={() => sfx.speak(fullReply, suspect.name, () => setIsSpeaking(true), () => setIsSpeaking(false))}
                  style={{
                    background: 'rgba(34, 211, 238, 0.12)',
                    border: '1px solid rgba(34, 211, 238, 0.35)',
                    color: 'var(--cyan)',
                    borderRadius: '9999px',
                    padding: '0.2rem 0.6rem',
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-tech)',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <RotateCcw size={12} /> Replay Voice
                </button>
              )}

              {/* Live Voice Waveform Bars */}
              {isSpeaking && (
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', height: '16px', marginLeft: '0.25rem' }}>
                  {[0, 1, 2, 3, 4].map((bar) => (
                    <motion.div
                      key={bar}
                      animate={{ height: ['4px', '15px', '6px', '14px', '4px'] }}
                      transition={{ repeat: Infinity, duration: 0.6, delay: bar * 0.1 }}
                      style={{ width: '3px', borderRadius: '2px', backgroundColor: 'var(--cyan)' }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Polygraph / Heartbeat ECG Monitor */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            minWidth: '150px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.8rem',
              fontFamily: 'var(--font-tech)',
              fontWeight: 700,
              color: stressLevel > 70 ? 'var(--rose)' : 'var(--emerald)'
            }}>
              <HeartPulse size={16} className={stressLevel > 70 ? 'animate-shake' : ''} />
              <span>{bpm} BPM</span>
            </div>

            {/* Live SVG EKG Heartbeat Line */}
            <div style={{
              width: '140px',
              height: '32px',
              backgroundColor: 'rgba(0,0,0,0.4)',
              borderRadius: 'var(--radius-sm)',
              border: stressLevel > 70 ? '1px solid rgba(239, 68, 68, 0.4)' : '1px solid rgba(52, 211, 153, 0.3)',
              overflow: 'hidden',
              marginTop: '0.35rem',
              position: 'relative'
            }}>
              <svg viewBox="0 0 140 32" style={{ width: '100%', height: '100%' }}>
                {stressLevel > 70 ? (
                  // Jagged fast panic EKG
                  <path
                    d="M 0 16 L 20 16 L 25 4 L 30 28 L 35 10 L 40 22 L 45 16 L 65 16 L 70 2 L 75 30 L 80 8 L 85 24 L 90 16 L 110 16 L 115 4 L 120 28 L 125 10 L 130 22 L 140 16"
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                ) : (
                  // Calm normal EKG
                  <path
                    d="M 0 16 L 30 16 L 35 8 L 40 24 L 45 14 L 50 16 L 85 16 L 90 8 L 95 24 L 100 14 L 105 16 L 140 16"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </div>

            <div style={{
              fontSize: '0.72rem',
              fontFamily: 'var(--font-tech)',
              color: stressLevel > 70 ? 'var(--rose)' : 'var(--emerald)',
              marginTop: '0.2rem'
            }}>
              POLYGRAPH: {stressLevel > 70 ? 'HIGH DECEPTION' : 'NORMAL TRUTH'}
            </div>
          </div>
        </div>

        {/* Question Selector Tabs & Confrontation Button */}
        <div>
          <div style={{
            fontSize: '0.75rem',
            fontFamily: 'var(--font-tech)',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            marginBottom: '0.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span>Choose Interrogation Line:</span>
            <span style={{ color: 'var(--cyan)' }}>Click button below to confront</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.5rem' }}>
            {topics.map((t) => {
              const active = selectedTopic === t.id && !isConfronted;
              return (
                <button
                  key={t.id}
                  onClick={() => handleTopicClick(t.id)}
                  style={{
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius-sm)',
                    border: active ? '1px solid var(--secondary)' : '1px solid var(--glass-border)',
                    backgroundColor: active ? 'rgba(255, 92, 168, 0.2)' : 'rgba(15, 12, 41, 0.5)',
                    color: active ? '#FFFFFF' : 'var(--text-light)',
                    fontSize: '0.8rem',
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

            {/* Special Dramatic Contradiction Confrontation Button */}
            <button
              onClick={handleConfrontClick}
              style={{
                padding: '0.65rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                border: isConfronted ? '2px solid var(--rose)' : '1px solid var(--coral)',
                backgroundColor: isConfronted ? 'rgba(239, 68, 68, 0.35)' : 'rgba(239, 68, 68, 0.15)',
                color: '#FFFFFF',
                fontSize: '0.82rem',
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                boxShadow: '0 0 15px rgba(239, 68, 68, 0.3)'
              }}
            >
              <Zap size={14} fill="#FBBF24" color="#FBBF24" />
              ⚡ Confront Contradiction!
            </button>
          </div>
        </div>

        {/* Detective Dialogue Prompt & Suspect Response */}
        <div style={{
          backgroundColor: 'rgba(15, 12, 41, 0.9)',
          borderRadius: 'var(--radius-md)',
          padding: '1.25rem',
          border: isConfronted ? '1px solid var(--rose)' : '1px solid rgba(124, 92, 255, 0.3)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          {/* Detective Prompt */}
          <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
            <span className="badge" style={{
              background: isConfronted ? 'var(--rose)' : 'var(--primary)',
              color: '#FFFFFF',
              flexShrink: 0
            }}>
              {isConfronted ? 'OBJECTION!' : 'DETECTIVE'}
            </span>
            <p style={{
              color: isConfronted ? '#FCA5A5' : 'var(--cyan)',
              fontStyle: 'italic',
              fontSize: '0.92rem',
              margin: 0,
              fontWeight: isConfronted ? 600 : 400
            }}>
              {isConfronted
                ? `"Your alibi has a fatal flaw! The forensic evidence directly contradicts your statement. Explain this right now!"`
                : `"${topics.find(t => t.id === selectedTopic)?.prompt}"`}
            </p>
          </div>

          {/* Suspect Response */}
          <div style={{
            display: 'flex',
            gap: '0.65rem',
            alignItems: 'flex-start',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            paddingTop: '0.85rem'
          }}>
            <span className="badge" style={{
              background: isConfronted ? 'var(--amber)' : 'var(--secondary)',
              color: '#090d16',
              fontWeight: 800,
              flexShrink: 0
            }}>
              {suspect.name.split(' ')[0]}
            </span>
            <motion.p
              key={selectedTopic + String(isConfronted)}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                color: isConfronted ? '#FDE047' : '#FFFFFF',
                fontSize: '0.95rem',
                lineHeight: 1.6,
                margin: 0
              }}
            >
              {renderHighlightedText()}
            </motion.p>
          </div>
          {!isConfronted && isCulprit && (
            <div style={{ fontSize: '0.72rem', color: 'var(--amber)', fontFamily: 'var(--font-tech)' }}>
              💡 Tip: Click any highlighted amber lie in the suspect&apos;s statement to slam an OBJECTION!
            </div>
          )}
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
              style={{
                background: 'linear-gradient(135deg, var(--secondary), var(--coral))',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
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
