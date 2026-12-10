import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipForward, RotateCcw, Film, Volume2, VolumeX } from 'lucide-react';
import { sfx } from '../utils/soundEffects';

export const CaseIntroCutscene = ({ isOpen, onComplete, dashboard }) => {
  const [sceneIndex, setSceneIndex] = useState(0); // 0, 1, 2
  const [isPlaying, setIsPlaying] = useState(true);
  const [voiceOn, setVoiceOn] = useState(true);

  const isCase2 = (dashboard?.caseNumber || '').includes('002');
  const isCase3 = (dashboard?.caseNumber || '').includes('003');

  const scenes = isCase3
    ? [
        {
          time: '00:04 AM',
          tag: 'CAM-01 // SECURITY MATRIX',
          caption: 'A master guard loops security cameras & clones Zoya’s executive badge!',
          voice: '12:04 A.M. Someone clones the executive badge and loops all campus security cameras.'
        },
        {
          time: '00:12 AM',
          tag: 'CAM-05 // DEAN TITANIUM SAFE',
          caption: 'The Dean’s wall safe is cracked open — stolen keys loaded onto an autonomous drone!',
          voice: '12:12 A.M. The Dean vault safe is breached and confidential keys are loaded onto a drone.'
        },
        {
          time: '00:18 AM',
          tag: 'CAM-09 // ROOFTOP HELIPAD',
          caption: 'Drone PHANTOM91VAULT blasts off into the night! Expose the insider!',
          voice: '12:18 A.M. The rogue drone launches from the rooftop. Expose the insider and their motive!'
        }
      ]
    : isCase2
    ? [
        {
          time: '01:52 AM',
          tag: 'CAM-02 // BREAKER ROOM',
          caption: 'A masked insider swipes an override card and shuts down Breaker #4!',
          voice: '1:52 A.M. An insider sabotages high-voltage Breaker 4, cutting power to the server vault.'
        },
        {
          time: '01:58 AM',
          tag: 'CAM-01 // MAIN SERVER VAULT',
          caption: 'Under red strobe lights, they plug a rogue USB into Terminal 2 and deploy ransomware!',
          voice: '1:58 A.M. Under emergency lights, the suspect plugs in a rogue USB and locks all exam databases.'
        },
        {
          time: '02:05 AM',
          tag: 'AUDIT TRAIL // COVER-UP',
          caption: 'An illicit $20,000 grade-tampering ledger is hidden. Unmask the saboteur!',
          voice: '2:05 A.M. Why destroy the logs? Expose the insider and their secret motive!'
        }
      ]
    : [
        {
          time: '21:47 PM',
          tag: 'CAM-03 // COMPUTER LAB 3',
          caption: 'Someone sneaks into Lab 3 and steals Ayesha’s encrypted SmartAttend USB drive!',
          voice: '9:47 P.M. Someone sneaks into Computer Lab 3 and steals the encrypted SmartAttend USB prototype.'
        },
        {
          time: '21:58 PM',
          tag: 'CAM-04 // NORTH GATE PARKING',
          caption: 'In heavy rain, a suspect throws a black tech bag in a silver sedan and speeds away!',
          voice: '9:58 P.M. Security cameras catch a suspect speeding out of the north gate with a black tech bag.'
        },
        {
          time: '22:10 PM',
          tag: 'CAM-02 // CAMPUS CAFÉ',
          caption: 'Two coffees bought on card #8842 — a secret late-night buyer handoff! Who did it?',
          voice: '10:10 P.M. A secret café meetup for a $15,000 bounty. Catch the thief!'
        }
      ];

  // Auto-advance storyboard movie frames
  useEffect(() => {
    if (!isOpen || !isPlaying) return;
    const timer = setInterval(() => {
      setSceneIndex((prev) => {
        if (prev < 2) return prev + 1;
        setIsPlaying(false);
        return prev;
      });
    }, 4500);
    return () => clearInterval(timer);
  }, [isOpen, isPlaying]);

  // Play SFX + Voice narration per scene
  useEffect(() => {
    if (!isOpen || !dashboard) return;
    if (sceneIndex === 0) sfx.playRadioStatic();
    if (sceneIndex === 1) sfx.playStamp();
    if (sceneIndex === 2) sfx.playContradiction();

    if (voiceOn) {
      sfx.speak(scenes[sceneIndex].voice, 'dispatch');
    } else {
      sfx.stopSpeaking();
    }
  }, [isOpen, sceneIndex, voiceOn, dashboard?.id]);

  // Reset when opened
  useEffect(() => {
    if (isOpen) {
      setSceneIndex(0);
      setIsPlaying(true);
    } else {
      sfx.stopSpeaking();
    }
    return () => sfx.stopSpeaking();
  }, [isOpen]);

  if (!isOpen || !dashboard) return null;

  const activeScene = scenes[sceneIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 250,
          background: 'rgba(4, 3, 14, 0.96)',
          backdropFilter: 'blur(14px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem'
        }}
      >
        <motion.div
          initial={{ scale: 0.94, y: 18 }}
          animate={{ scale: 1, y: 0 }}
          className="glass-card"
          style={{
            maxWidth: '820px',
            width: '100%',
            padding: '1.25rem',
            border: '2px solid rgba(34, 211, 238, 0.45)',
            boxShadow: '0 25px 70px rgba(0, 0, 0, 0.9), 0 0 40px rgba(124, 92, 255, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.9rem'
          }}
        >
          {/* Movie Player Top Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Film size={18} color="var(--cyan)" />
              <span style={{
                fontFamily: 'var(--font-tech)',
                fontSize: '0.82rem',
                color: 'var(--cyan)',
                letterSpacing: '0.08em',
                fontWeight: 700
              }}>
                CRIME REPLAY MOVIE • {dashboard.caseNumber}: {dashboard.title.toUpperCase()}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setVoiceOn((v) => !v)}
                className="btn btn-secondary btn-sm"
                style={{ padding: '0.3rem 0.65rem', fontSize: '0.74rem', gap: '0.3rem' }}
              >
                {voiceOn ? <Volume2 size={14} color="var(--emerald)" /> : <VolumeX size={14} color="var(--coral)" />}
                {voiceOn ? 'Voice ON' : 'Muted'}
              </button>

              <button
                type="button"
                onClick={() => { sfx.stopSpeaking(); onComplete(); }}
                className="btn btn-primary btn-sm"
                style={{
                  background: 'linear-gradient(135deg, var(--secondary), var(--primary))',
                  padding: '0.35rem 0.85rem',
                  fontSize: '0.78rem',
                  gap: '0.35rem'
                }}
              >
                <SkipForward size={14} />
                Play Game Now
              </button>
            </div>
          </div>

          {/* ============================================================== */}
          {/* ANIMATED VIDEO SCREEN (16:9 SVG CINEMA STAGE)                  */}
          {/* ============================================================== */}
          <div style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            backgroundColor: '#050816',
            border: '2px solid rgba(255, 255, 255, 0.14)',
            boxShadow: 'inset 0 0 40px rgba(0,0,0,0.85)'
          }}>
            {/* CCTV / Film Overlay HUD */}
            <div style={{
              position: 'absolute',
              top: '12px',
              left: '14px',
              right: '14px',
              zIndex: 10,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              pointerEvents: 'none'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                background: 'rgba(0,0,0,0.68)',
                padding: '0.25rem 0.65rem',
                borderRadius: '6px',
                fontFamily: 'monospace',
                fontSize: '0.78rem',
                color: '#F8FAFC',
                border: '1px solid rgba(255,255,255,0.15)'
              }}>
                <motion.span
                  animate={{ opacity: [1, 0.15, 1] }}
                  transition={{ repeat: Infinity, duration: 0.9 }}
                  style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#EF4444' }}
                />
                REC • {activeScene.tag}
              </div>

              <div style={{
                background: 'rgba(0,0,0,0.72)',
                padding: '0.25rem 0.65rem',
                borderRadius: '6px',
                fontFamily: 'monospace',
                fontSize: '0.82rem',
                color: '#FBBF24',
                fontWeight: 700
              }}>
                🕒 {activeScene.time}
              </div>
            </div>

            {/* Subtle VHS Scanlines */}
            <div style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 3px)',
              pointerEvents: 'none',
              zIndex: 8
            }} />

            {/* ANIMATED SCENE STAGE */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${isCase2 ? 'c2' : 'c1'}-${sceneIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                style={{ width: '100%', height: '100%' }}
              >
                <svg viewBox="0 0 800 450" style={{ width: '100%', height: '100%' }}>
                  {/* ========================= CASE 1 SCENES ========================= */}
                  {!isCase2 && !isCase3 && sceneIndex === 0 && (
                    <g>
                      {/* Lab 3 Background */}
                      <rect width="800" height="450" fill="#070c1f" />
                      <polygon points="0,330 800,330 800,450 0,450" fill="#0f172a" />
                      {/* Door on Left with RFID Reader */}
                      <rect x="45" y="110" width="95" height="220" fill="#1e293b" stroke="#334155" strokeWidth="3" />
                      <motion.circle
                        cx="155" cy="210" r="8"
                        animate={{ fill: ['#ef4444', '#22c55e', '#22c55e'] }}
                        transition={{ duration: 1.5 }}
                      />
                      <text x="145" y="192" fill="#34d399" fontFamily="monospace" fontSize="11">RFID #4092</text>

                      {/* Ayesha's Desk on Right */}
                      <rect x="470" y="245" width="220" height="18" fill="#334155" />
                      <rect x="495" y="263" width="16" height="67" fill="#1e293b" />
                      <rect x="650" y="263" width="16" height="67" fill="#1e293b" />
                      {/* Glowing Laptop */}
                      <polygon points="540,245 620,245 635,195 555,195" fill="#0ea5e9" opacity="0.85" />
                      <text x="556" y="222" fill="#ffffff" fontFamily="monospace" fontSize="10" fontWeight="bold">SMARTATTEND</text>

                      {/* Animated Thief Silhouette Walking Up & Snatching USB */}
                      <motion.g
                        initial={{ x: 90, y: 0 }}
                        animate={{ x: [90, 390, 390, 220], y: [0, -6, 0, -4] }}
                        transition={{ duration: 4.1, times: [0, 0.45, 0.65, 1] }}
                      >
                        {/* Body / Hoodie Silhouette */}
                        <ellipse cx="100" cy="332" rx="28" ry="8" fill="rgba(0,0,0,0.6)" />
                        <path d="M 75 230 Q 100 205 125 230 L 132 320 L 68 320 Z" fill="#020617" stroke="#f43f5e" strokeWidth="2.5" />
                        <circle cx="100" cy="195" r="24" fill="#020617" stroke="#f43f5e" strokeWidth="2.5" />
                        {/* Glowing Eyes */}
                        <circle cx="108" cy="193" r="3" fill="#f43f5e" />
                        {/* Black Backpack */}
                        <rect x="60" y="235" width="20" height="45" rx="5" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                        {/* Extended Arm */}
                        <line x1="118" y1="245" x2="155" y2="232" stroke="#f43f5e" strokeWidth="7" strokeLinecap="round" />
                      </motion.g>

                      {/* Glowing USB Flash Drive disappearing into thief's hand */}
                      <motion.g
                        initial={{ x: 520, y: 235, opacity: 1, scale: 1 }}
                        animate={{
                          x: [520, 520, 375],
                          y: [235, 220, 250],
                          opacity: [1, 1, 0],
                          scale: [1, 1.4, 0.5]
                        }}
                        transition={{ duration: 3.6, times: [0, 0.55, 0.9] }}
                      >
                        <rect x="0" y="0" width="26" height="14" rx="3" fill="#22d3ee" stroke="#ffffff" strokeWidth="1.5" />
                        <rect x="26" y="3" width="9" height="8" fill="#cbd5e1" />
                        <text x="-10" y="-8" fill="#22d3ee" fontFamily="monospace" fontSize="11" fontWeight="bold">USB STOLEN!</text>
                      </motion.g>
                    </g>
                  )}

                  {!isCase2 && !isCase3 && sceneIndex === 1 && (
                    <g>
                      {/* Rainy Parking Area */}
                      <rect width="800" height="450" fill="#030712" />
                      <rect x="0" y="300" width="800" height="150" fill="#0f172a" />
                      <line x1="0" y1="365" x2="800" y2="365" stroke="#fbbf24" strokeWidth="4" strokeDasharray="30 25" />

                      {/* Falling Rain Streaks */}
                      {Array.from({ length: 24 }).map((_, i) => (
                        <motion.line
                          key={i}
                          x1={(i * 37) % 800}
                          y1={-30}
                          x2={((i * 37) % 800) - 20}
                          y2={460}
                          stroke="rgba(56, 189, 248, 0.35)"
                          strokeWidth="1.5"
                          strokeDasharray="14 26"
                          animate={{ y: [0, 80] }}
                          transition={{ repeat: Infinity, duration: 0.45, delay: (i % 5) * 0.08 }}
                        />
                      ))}

                      {/* Speeding Silver Sedan */}
                      <motion.g
                        initial={{ x: -240 }}
                        animate={{ x: 860 }}
                        transition={{ duration: 3.6, ease: 'easeIn' }}
                      >
                        {/* Headlight beam */}
                        <polygon points="240,295 450,255 450,340" fill="rgba(253, 224, 71, 0.28)" />
                        <path d="M 30 300 L 70 255 L 180 255 L 230 295 L 250 325 L 20 325 Z" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="2" />
                        <polygon points="80,262 170,262 205,292 60,292" fill="#0f172a" />
                        {/* Thief & Black Bag inside */}
                        <circle cx="155" cy="278" r="10" fill="#f43f5e" />
                        <rect x="180" y="275" width="16" height="14" fill="#020617" />
                        <circle cx="70" cy="325" r="22" fill="#020617" stroke="#cbd5e1" strokeWidth="3" />
                        <circle cx="205" cy="325" r="22" fill="#020617" stroke="#cbd5e1" strokeWidth="3" />
                        <text x="55" y="242" fill="#fbbf24" fontFamily="monospace" fontSize="13" fontWeight="bold">SPEEDING EXIT &gt;&gt;&gt;</text>
                      </motion.g>
                    </g>
                  )}

                  {!isCase2 && !isCase3 && sceneIndex === 2 && (
                    <g>
                      {/* Campus Cafe Hand-Off */}
                      <rect width="800" height="450" fill="#1a0f08" />
                      <rect x="0" y="310" width="800" height="140" fill="#2c170b" />
                      {/* Cafe Table */}
                      <rect x="260" y="260" width="280" height="18" rx="4" fill="#78350f" stroke="#f59e0b" strokeWidth="2" />
                      <rect x="385" y="278" width="30" height="80" fill="#451a03" />

                      {/* Suspect Left & Buyer Right */}
                      <circle cx="215" cy="185" r="26" fill="#020617" stroke="#f43f5e" strokeWidth="3" />
                      <path d="M 180 220 Q 215 200 250 220 L 255 320 L 175 320 Z" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" />

                      <circle cx="585" cy="185" r="26" fill="#1e293b" stroke="#fbbf24" strokeWidth="3" />
                      <path d="M 550 220 Q 585 200 620 220 L 625 320 L 545 320 Z" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />

                      {/* Animated Briefcase / USB sliding across table + Money popping up */}
                      <motion.g
                        initial={{ x: 260 }}
                        animate={{ x: 470 }}
                        transition={{ duration: 2.2, ease: 'easeInOut' }}
                      >
                        <rect x="0" y="228" width="42" height="30" rx="4" fill="#020617" stroke="#22d3ee" strokeWidth="2" />
                        <text x="4" y="247" fill="#22d3ee" fontFamily="monospace" fontSize="9">USB</text>
                      </motion.g>

                      <motion.text
                        x="325" y="135"
                        fill="#34d399"
                        fontFamily="monospace"
                        fontSize="26"
                        fontWeight="bold"
                        animate={{ y: [155, 120], opacity: [0, 1] }}
                        transition={{ duration: 1.4, delay: 1.1 }}
                      >
                        $$$ $15,000 BOUNTY!
                      </motion.text>

                      {/* 2 Coffee Cups */}
                      <rect x="360" y="238" width="16" height="22" fill="#fde68a" rx="2" />
                      <rect x="415" y="238" width="16" height="22" fill="#fde68a" rx="2" />
                    </g>
                  )}

                  {/* ========================= CASE 2 SCENES ========================= */}
                  {isCase2 && sceneIndex === 0 && (
                    <g>
                      <rect width="800" height="450" fill="#120b05" />
                      {/* Breaker Box */}
                      <rect x="270" y="90" width="260" height="240" rx="8" fill="#27272a" stroke="#f59e0b" strokeWidth="3" />
                      <rect x="365" y="140" width="70" height="110" fill="#09090b" stroke="#ef4444" strokeWidth="2" />
                      <text x="345" y="122" fill="#fde047" fontFamily="monospace" fontSize="14" fontWeight="bold">BREAKER #4</text>

                      {/* Animated Switch Flipping OFF */}
                      <motion.rect
                        x="380" y="155" width="40" height="32" rx="4"
                        animate={{ y: [155, 208], fill: ['#22c55e', '#ef4444'] }}
                        transition={{ duration: 1.5, delay: 1.1 }}
                      />

                      {/* Thief Hand / Figure */}
                      <motion.g
                        initial={{ x: -120 }}
                        animate={{ x: 165 }}
                        transition={{ duration: 1.4 }}
                      >
                        <circle cx="100" cy="185" r="24" fill="#020617" stroke="#f59e0b" strokeWidth="2.5" />
                        <path d="M 70 220 Q 100 200 130 220 L 135 340 L 65 340 Z" fill="#020617" stroke="#f59e0b" strokeWidth="2" />
                        <line x1="125" y1="235" x2="215" y2="195" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
                      </motion.g>

                      {/* Blackout Darkening Flash */}
                      <motion.rect
                        width="800" height="450" fill="#000000"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0, 0.72] }}
                        transition={{ duration: 3.5, times: [0, 0.65, 1] }}
                      />
                      <motion.text
                        x="255" y="385" fill="#ef4444" fontFamily="monospace" fontSize="22" fontWeight="bold"
                        animate={{ opacity: [0, 0, 1] }}
                        transition={{ duration: 3.5, times: [0, 0.65, 0.9] }}
                      >
                        ⚡ POWER BLACKOUT @ 01:52 AM
                      </motion.text>
                    </g>
                  )}

                  {isCase2 && sceneIndex === 1 && (
                    <g>
                      <rect width="800" height="450" fill="#040814" />
                      {/* Red Emergency Strobe */}
                      <motion.rect
                        width="800" height="450" fill="#ef4444"
                        animate={{ opacity: [0.02, 0.16, 0.02] }}
                        transition={{ repeat: Infinity, duration: 0.7 }}
                      />
                      {/* Mainframe Monitor */}
                      <rect x="240" y="95" width="320" height="190" rx="8" fill="#090d16" stroke="#ef4444" strokeWidth="3" />
                      <text x="275" y="145" fill="#f43f5e" fontFamily="monospace" fontSize="18" fontWeight="bold">RANSOMWARE UPLOAD</text>
                      {/* Animated Progress Bar */}
                      <rect x="280" y="180" width="240" height="26" rx="4" fill="#1e293b" />
                      <motion.rect
                        x="280" y="180" height="26" rx="4" fill="#ef4444"
                        initial={{ width: 10 }}
                        animate={{ width: 240 }}
                        transition={{ duration: 2.6 }}
                      />
                      <text x="305" y="245" fill="#fde047" fontFamily="monospace" fontSize="14">EXAM DB ENCRYPTED • 5 BTC</text>
                      {/* Rogue USB plugged in */}
                      <motion.rect
                        x="200" y="305" width="44" height="18" rx="3" fill="#f43f5e"
                        initial={{ x: 110 }}
                        animate={{ x: 205 }}
                        transition={{ duration: 1.2 }}
                      />
                    </g>
                  )}

                  {isCase2 && sceneIndex === 2 && (
                    <g>
                      <rect width="800" height="450" fill="#0b0618" />
                      <rect x="180" y="85" width="440" height="270" rx="10" fill="#020617" stroke="#a855f7" strokeWidth="3" />
                      <text x="220" y="135" fill="#c084fc" fontFamily="monospace" fontSize="18" fontWeight="bold">SECRET FILE DECRYPTED</text>
                      <text x="220" y="185" fill="#fde047" fontFamily="monospace" fontSize="16">GRADE TAMPERING LEDGER: $20,000</text>
                      <motion.text
                        x="220" y="235" fill="#ef4444" fontFamily="monospace" fontSize="16" fontWeight="bold"
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ repeat: Infinity, duration: 0.6 }}
                      >
                        &gt; EXECUTING: purge_audit_records.sh
                      </motion.text>
                      <text x="220" y="295" fill="#34d399" fontFamily="monospace" fontSize="15">WHO SABOTAGED THE VAULT TO HIDE THIS?</text>
                    </g>
                  )}

                  {/* ========================= CASE 3 SCENES ========================= */}
                  {isCase3 && (
                    <g>
                      <rect width="800" height="450" fill="#120714" />
                      <polygon points="0,330 800,330 800,450 0,450" fill="#1b0e24" />
                      {/* Titanium Safe / Helipad Drone Visual */}
                      <rect x="250" y="100" width="300" height="190" rx="10" fill="#090612" stroke="#FBBF24" strokeWidth="3" />
                      <text x="285" y="145" fill="#FBBF24" fontFamily="monospace" fontSize="18" fontWeight="bold">
                        {sceneIndex === 0 ? 'CAMERA LOOP EXECUTED' : sceneIndex === 1 ? 'TITANIUM SAFE BREACHED' : 'DRONE LAUNCHED 🛸'}
                      </text>
                      <motion.g
                        animate={sceneIndex === 2 ? { y: [10, -90], x: [0, 140] } : { rotate: [0, 360] }}
                        transition={{ duration: 3.2, repeat: Infinity }}
                        style={{ transformOrigin: '400px 215px' }}
                      >
                        <circle cx="400" cy="215" r="34" fill="#1e293b" stroke="#22d3ee" strokeWidth="3" />
                        <text x="383" y="222" fill="#22d3ee" fontFamily="monospace" fontSize="16" fontWeight="bold">
                          {sceneIndex === 2 ? '🛸' : '🔐'}
                        </text>
                      </motion.g>
                      <text x="275" y="268" fill="#F43F5E" fontFamily="monospace" fontSize="13">
                        {sceneIndex === 0 ? 'RFID CLONED: ZOYA_KHAN' : sceneIndex === 1 ? 'VAULT PIN: 4058 // REVENGE' : 'SIGNAL: PHANTOM_PROTOCOL_91'}
                      </text>
                    </g>
                  )}
                </svg>
              </motion.div>
            </AnimatePresence>

            {/* Movie Subtitle Caption Strip */}
            <div style={{
              position: 'absolute',
              bottom: '12px',
              left: '16px',
              right: '16px',
              zIndex: 12,
              background: 'rgba(5, 3, 16, 0.88)',
              border: '1px solid rgba(34, 211, 238, 0.4)',
              borderRadius: '8px',
              padding: '0.6rem 1rem',
              textAlign: 'center',
              color: '#FFFFFF',
              fontSize: '0.96rem',
              fontWeight: 600,
              boxShadow: '0 6px 20px rgba(0,0,0,0.7)'
            }}>
              {activeScene.caption}
            </div>
          </div>

          {/* Movie Playback Controls */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="btn btn-secondary btn-sm"
                style={{ gap: '0.35rem' }}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>

              <button
                type="button"
                onClick={() => { setSceneIndex(0); setIsPlaying(true); }}
                className="btn btn-secondary btn-sm"
                style={{ gap: '0.35rem' }}
              >
                <RotateCcw size={14} /> Replay
              </button>
            </div>

            {/* Scene Selector Tabs (1, 2, 3) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              {scenes.map((sc, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => { setSceneIndex(idx); setIsPlaying(true); }}
                  style={{
                    padding: '0.32rem 0.75rem',
                    borderRadius: '9999px',
                    border: sceneIndex === idx ? '1px solid var(--cyan)' : '1px solid var(--glass-border)',
                    background: sceneIndex === idx ? 'rgba(34, 211, 238, 0.2)' : 'rgba(255,255,255,0.05)',
                    color: sceneIndex === idx ? 'var(--cyan)' : 'var(--text-muted)',
                    fontFamily: 'var(--font-tech)',
                    fontSize: '0.75rem',
                    cursor: 'pointer'
                  }}
                >
                  Clip {idx + 1}: {sc.time}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => { sfx.stopSpeaking(); onComplete(); }}
              className="btn btn-primary btn-sm"
              style={{
                background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                gap: '0.4rem'
              }}
            >
              <Play size={15} fill="currentColor" />
              Start Solving!
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
