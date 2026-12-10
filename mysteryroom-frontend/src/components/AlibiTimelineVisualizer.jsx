import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Play, Pause, Zap, CheckCircle2 } from 'lucide-react';
import { sfx } from '../utils/soundEffects';

export const AlibiTimelineVisualizer = ({ caseNumber = 'CASE #001' }) => {
  const [progress, setProgress] = useState(55); // 0 to 100
  const [playing, setPlaying] = useState(true);

  const isCase2 = caseNumber.includes('002');
  const isCase3 = caseNumber.includes('003');

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1.2));
    }, 90);
    return () => clearInterval(id);
  }, [playing]);

  const tracks = isCase3
    ? [
        {
          name: 'Tariq Mehmood',
          claim: 'Claimed: South Gate Patrol',
          truth: 'Override (00:04) + Drone (00:18)',
          collisionStart: 38,
          collisionEnd: 78,
          isLiar: true
        },
        {
          name: 'Elena Rostova',
          claim: 'Main Auditorium Lecture',
          truth: 'Verified by 80 Witnesses',
          collisionStart: -1,
          collisionEnd: -1,
          isLiar: false
        },
        {
          name: 'Zoya Khan',
          claim: 'Hostel Dorms (Badge Stolen)',
          truth: 'Badge Cloned @ Terminal #1',
          collisionStart: -1,
          collisionEnd: -1,
          isLiar: false
        }
      ]
    : isCase2
    ? [
        {
          name: 'Zayn Farooq',
          claim: 'Claimed: Home Netflix',
          truth: 'Breaker #4 + Vault @ 01:52',
          collisionStart: 42,
          collisionEnd: 74,
          isLiar: true
        },
        {
          name: 'Prof. Nadia Vance',
          claim: 'Cyber Lab (Sandbox)',
          truth: 'Verified Loopback 127.0.0.1',
          collisionStart: -1,
          collisionEnd: -1,
          isLiar: false
        },
        {
          name: 'Bilal Ahmed',
          claim: 'Diesel Generator Room',
          truth: 'Verified Reset @ 01:55',
          collisionStart: -1,
          collisionEnd: -1,
          isLiar: false
        }
      ]
    : [
        {
          name: 'Hamza Raza',
          claim: 'Claimed: Sleeping @ Home',
          truth: 'Lab RFID (21:47) + Café (22:10)',
          collisionStart: 42,
          collisionEnd: 82,
          isLiar: true
        },
        {
          name: 'Dr. Kamran Shah',
          claim: 'Faculty Banquet (18:30–22:30)',
          truth: 'Verified by Dean Roll',
          collisionStart: -1,
          collisionEnd: -1,
          isLiar: false
        },
        {
          name: 'Sana Tariq',
          claim: 'Campus Café Study',
          truth: 'Left before crime',
          collisionStart: -1,
          collisionEnd: -1,
          isLiar: false
        }
      ];

  const timeLabels = isCase3
    ? ['23:30', '00:00', '00:04 ⚡', '00:22 ⚡', '02:30']
    : isCase2
    ? ['23:00', '00:30', '01:52 ⚡', '02:05', '03:30']
    : ['18:00', '20:00', '21:47 ⚡', '22:10 ⚡', '23:30'];

  return (
    <div
      className="glass-card"
      style={{
        padding: '1.15rem 1.35rem',
        marginBottom: '1.5rem',
        border: '1px solid rgba(255, 92, 168, 0.38)',
        background: 'linear-gradient(145deg, rgba(16, 12, 42, 0.92), rgba(26, 12, 38, 0.92))'
      }}
    >
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '0.85rem',
        flexWrap: 'wrap',
        gap: '0.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Clock size={18} color="var(--secondary)" />
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.95rem', color: '#fff', fontWeight: 700 }}>
            ANIMATED ALIBI LIE-COLLISION TIMELINE
          </span>
        </div>

        <button
          type="button"
          onClick={() => { sfx.playClick(); setPlaying((p) => !p); }}
          className="btn btn-secondary btn-sm"
          style={{ padding: '0.3rem 0.75rem', fontSize: '0.75rem', gap: '0.35rem' }}
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
          {playing ? 'Pause Timeline' : 'Play Timeline'}
        </button>
      </div>

      {/* Time Labels Strip */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '0.72rem',
        fontFamily: 'monospace',
        color: 'var(--cyan)',
        marginBottom: '0.4rem'
      }}>
        {timeLabels.map((t) => (
          <span key={t} style={{ color: t.includes('⚡') ? '#EF4444' : 'var(--cyan)', fontWeight: t.includes('⚡') ? 800 : 500 }}>
            {t}
          </span>
        ))}
      </div>

      {/* Animated Tracks */}
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '0.6rem', padding: '0.35rem 0' }}>
        {/* Moving Vertical Laser Cursor */}
        <div style={{
          position: 'absolute',
          left: `${progress}%`,
          top: 0,
          bottom: 0,
          width: '2px',
          backgroundColor: '#22D3EE',
          boxShadow: '0 0 12px #22D3EE',
          zIndex: 4,
          pointerEvents: 'none'
        }} />

        {tracks.map((tr) => {
          const colliding = tr.isLiar && progress >= tr.collisionStart && progress <= tr.collisionEnd;
          return (
            <div
              key={tr.name}
              style={{
                position: 'relative',
                padding: '0.55rem 0.75rem',
                borderRadius: '10px',
                backgroundColor: colliding ? 'rgba(239, 68, 68, 0.22)' : 'rgba(15, 12, 41, 0.75)',
                border: colliding ? '1px solid #EF4444' : '1px solid rgba(255,255,255,0.1)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.75rem',
                flexWrap: 'wrap',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span style={{ fontWeight: 700, fontSize: '0.86rem', color: '#fff' }}>{tr.name}</span>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>({tr.claim})</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                {colliding ? (
                  <motion.span
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ repeat: Infinity, duration: 0.4 }}
                    style={{
                      fontSize: '0.74rem',
                      fontFamily: 'var(--font-tech)',
                      fontWeight: 800,
                      color: '#FCA5A5',
                      background: '#991B1B',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '999px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <Zap size={12} fill="#FBBF24" color="#FBBF24" />
                    LIE DETECTED: {tr.truth}
                  </motion.span>
                ) : (
                  <span style={{
                    fontSize: '0.74rem',
                    fontFamily: 'var(--font-tech)',
                    color: tr.isLiar ? 'var(--amber)' : 'var(--emerald)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}>
                    {!tr.isLiar && <CheckCircle2 size={12} />}
                    {tr.isLiar ? '⚠️ Watch red zone...' : tr.truth}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Scrub Slider */}
      <input
        type="range"
        min="0"
        max="100"
        value={progress}
        onChange={(e) => {
          setPlaying(false);
          setProgress(parseFloat(e.target.value));
        }}
        style={{ width: '100%', marginTop: '0.5rem', cursor: 'pointer' }}
      />
    </div>
  );
};
