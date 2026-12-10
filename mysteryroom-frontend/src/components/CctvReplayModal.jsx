import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Modal } from './Modal';
import { Video, Play, Pause, Camera, CheckCircle2, AlertTriangle } from 'lucide-react';
import { sfx } from '../utils/soundEffects';
import toast from 'react-hot-toast';

export const CctvReplayModal = ({ isOpen, onClose, caseNumber = 'CASE #001' }) => {
  const [frame, setFrame] = useState(15); // 0 to 100 timeline
  const [playing, setPlaying] = useState(true);
  const [captured, setCaptured] = useState(false);

  const isCase2 = caseNumber.includes('002');
  const isCase3 = caseNumber.includes('003');

  useEffect(() => {
    if (!isOpen) return;
    setCaptured(false);
    setFrame(12);
    setPlaying(true);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !playing) return;
    const id = setInterval(() => {
      setFrame((prev) => (prev >= 100 ? 0 : prev + 1.5));
    }, 90);
    return () => clearInterval(id);
  }, [isOpen, playing]);

  // Crime window on timeline: frames 42 -> 78
  const isSuspectVisible = frame >= 38 && frame <= 82;
  const progressNormalized = Math.max(0, Math.min(1, (frame - 38) / 44));
  const suspectX = 110 + progressNormalized * 520;

  // Map 0..100 frame to realistic timestamp
  const baseMinutes = isCase3 ? 1435 : isCase2 ? 110 : 1300; // 23:55, 01:50 AM, or 21:40 PM
  const totalMins = Math.floor(baseMinutes + (frame / 100) * 25);
  const hh = String(Math.floor(totalMins / 60) % 24).padStart(2, '0');
  const mm = String(totalMins % 60).padStart(2, '0');
  const ss = String(Math.floor((frame * 3) % 60)).padStart(2, '0');

  const handleCapture = () => {
    if (isSuspectVisible) {
      setPlaying(false);
      setCaptured(true);
      sfx.playEvidenceFound();
      toast.success(
        isCase3
          ? '📸 SNAPSHOT SAVED! Tariq caught cloning badge & launching rooftop drone at 00:04–00:18 AM!'
          : isCase2
          ? '📸 SNAPSHOT SAVED! Suspect caught at Breaker #4 / Vault at 01:52 AM!'
          : '📸 SNAPSHOT SAVED! Hamza caught entering Lab 3 & fleeing at 21:47–21:58!'
      );
    } else {
      sfx.playError();
      toast.error('Nothing suspicious in frame right now! Scrub slider to the RED motion zone!');
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isCase2 ? 'CCTV Monitor: Vault & Breaker Cam' : 'CCTV Monitor: Lab 3 & North Gate'}
      icon={<Video size={20} color="var(--cyan)" />}
      maxWidth="760px"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {/* Camera Feed Screen */}
        <div style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16 / 9',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          backgroundColor: '#040812',
          border: isSuspectVisible ? '2px solid var(--rose)' : '2px solid rgba(34, 211, 238, 0.35)'
        }}>
          {/* Top Camera Info */}
          <div style={{
            position: 'absolute',
            top: '10px',
            left: '12px',
            right: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            zIndex: 5,
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            color: '#e2e8f0'
          }}>
            <span style={{ background: 'rgba(0,0,0,0.7)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
              ● LIVE PLAYBACK • {isCase2 ? 'SUB-VAULT CAM 02' : 'CORRIDOR CAM 03'}
            </span>
            <span style={{
              background: isSuspectVisible ? 'rgba(239, 68, 68, 0.85)' : 'rgba(0,0,0,0.7)',
              padding: '0.2rem 0.55rem',
              borderRadius: '4px',
              fontWeight: 700
            }}>
              {hh}:{mm}:{ss} {isSuspectVisible ? '⚠️ MOTION!' : ''}
            </span>
          </div>

          <svg viewBox="0 0 800 450" style={{ width: '100%', height: '100%' }}>
            {/* Hallway / Vault floor & walls */}
            <rect width="800" height="450" fill="#060d18" />
            <polygon points="0,320 800,320 800,450 0,450" fill="#0f172a" />
            <rect x="60" y="90" width="120" height="230" fill="#1e293b" stroke="#334155" strokeWidth="2" />
            <rect x="610" y="120" width="130" height="200" fill="#111827" stroke={isCase2 ? '#ef4444' : '#22d3ee'} strokeWidth="2" />
            <text x="625" y="155" fill={isCase2 ? '#ef4444' : '#22d3ee'} fontFamily="monospace" fontSize="12">
              {isCase2 ? 'BREAKER #4' : 'LAB 3 TERMINAL'}
            </text>

            {/* Suspect Moving Across Frame */}
            {isSuspectVisible && (
              <g transform={`translate(${suspectX}, 0)`}>
                {/* Target Tracking Reticle */}
                <rect x="-46" y="135" width="92" height="190" fill="rgba(239, 68, 68, 0.1)" stroke="#ef4444" strokeWidth="2" strokeDasharray="8 4" />
                <text x="-44" y="125" fill="#ef4444" fontFamily="monospace" fontSize="11" fontWeight="bold">
                  {isCase2 ? 'ZAYN? [OVERRIDE]' : 'SUSPECT [RFID #4092]'}
                </text>

                {/* Shadow & Figure */}
                <ellipse cx="0" cy="322" rx="26" ry="7" fill="rgba(0,0,0,0.7)" />
                <circle cx="0" cy="180" r="22" fill="#020617" stroke="#f43f5e" strokeWidth="2.5" />
                <path d="M -25 212 Q 0 192 25 212 L 32 315 L -32 315 Z" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" />
                {/* Stolen Bag / USB Prop */}
                <rect x="18" y="238" width="24" height="30" rx="4" fill="#020617" stroke="#22d3ee" strokeWidth="2" />
                <text x="21" y="257" fill="#22d3ee" fontFamily="monospace" fontSize="8">
                  {isCase2 ? 'USB' : 'BAG'}
                </text>
              </g>
            )}
          </svg>

          {/* Snapshot Freeze Flash */}
          {captured && (
            <motion.div
              initial={{ opacity: 0.9 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              style={{ position: 'absolute', inset: 0, backgroundColor: '#fff', pointerEvents: 'none', zIndex: 10 }}
            />
          )}
        </div>

        {/* Scrubber Slider with Red Alert Zone Marker */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontFamily: 'var(--font-tech)', color: 'var(--text-muted)' }}>
            <span>TIMELINE SCRUBBER (Drag to Red Motion Spike)</span>
            <span style={{ color: isSuspectVisible ? 'var(--rose)' : 'var(--cyan)' }}>
              {isSuspectVisible ? '⚠️ SUSPECT IN FRAME — SNAP PHOTO!' : 'Scanning quiet footage...'}
            </span>
          </div>

          <div style={{ position: 'relative', padding: '0.35rem 0' }}>
            {/* Red motion zone highlight */}
            <div style={{
              position: 'absolute',
              left: '38%',
              width: '44%',
              top: '50%',
              transform: 'translateY(-50%)',
              height: '8px',
              backgroundColor: 'rgba(239, 68, 68, 0.45)',
              borderRadius: '4px',
              pointerEvents: 'none'
            }} />
            <input
              type="range"
              min="0"
              max="100"
              step="0.5"
              value={frame}
              onChange={(e) => {
                setPlaying(false);
                setCaptured(false);
                setFrame(parseFloat(e.target.value));
              }}
              style={{ width: '100%', cursor: 'pointer', position: 'relative', zIndex: 2 }}
            />
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="btn btn-secondary btn-sm"
            style={{ gap: '0.4rem' }}
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
            {playing ? 'Pause Tape' : 'Play Tape'}
          </button>

          <button
            type="button"
            onClick={handleCapture}
            className="btn btn-primary"
            style={{
              background: captured
                ? 'linear-gradient(135deg, #10b981, #059669)'
                : isSuspectVisible
                ? 'linear-gradient(135deg, #ef4444, #f59e0b)'
                : 'rgba(255,255,255,0.1)',
              gap: '0.5rem'
            }}
          >
            {captured ? <CheckCircle2 size={18} /> : isSuspectVisible ? <Camera size={18} /> : <AlertTriangle size={16} />}
            {captured ? 'Suspect Frame Captured!' : 'Capture Suspect Frame'}
          </button>
        </div>
      </div>
    </Modal>
  );
};
