import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LocationThumbnail } from './ThemedThumbnails';
import { MapPin, Search, CheckCircle2, Radar, Compass, Eye, Sparkles } from 'lucide-react';
import { sfx } from '../utils/soundEffects';

export const LocationCard = ({ location, onInvestigate, onOpenExplorer }) => {
  const [scanning, setScanning] = useState(false);

  const handleInvestigateClick = async (e) => {
    e.stopPropagation();
    setScanning(true);
    sfx.playScan();
    try {
      await onInvestigate(location.id);
    } finally {
      setScanning(false);
    }
  };

  const handleOpenExplorer = () => {
    sfx.playClick();
    if (onOpenExplorer) {
      onOpenExplorer(location);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="glass-card"
      style={{
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        border: location.visited ? '1px solid rgba(52, 211, 153, 0.4)' : '1px solid var(--glass-border)',
        cursor: 'pointer'
      }}
      onClick={handleOpenExplorer}
    >
      <div className="glass-card-glow" />

      <div>
        {/* Themed Scene Thumbnail Vector Art - Clickable */}
        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-md)' }}>
          <LocationThumbnail name={location.name} />

          {/* Hover overlay hint */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(15, 12, 41, 0.9) 0%, transparent 60%)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            paddingBottom: '0.75rem',
            opacity: 0.9
          }}>
            <span style={{
              fontSize: '0.75rem',
              fontFamily: 'var(--font-tech)',
              color: 'var(--cyan)',
              backgroundColor: 'rgba(15, 12, 41, 0.85)',
              padding: '0.2rem 0.6rem',
              borderRadius: '9999px',
              border: '1px solid var(--cyan)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}>
              <Eye size={12} />
              Click to Open 3D Scene View
            </span>
          </div>

          {scanning && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              borderRadius: 'var(--radius-md)',
              border: '2px solid var(--cyan)',
              boxShadow: '0 0 20px var(--cyan-glow)',
              pointerEvents: 'none',
              animation: 'pulseGlow 0.8s infinite alternate'
            }} />
          )}
        </div>

        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '0.75rem',
          marginTop: '0.75rem'
        }}>
          <h4 style={{ fontSize: '1.25rem', color: '#FFFFFF', margin: 0 }}>
            {location.name}
          </h4>

          {location.visited ? (
            <span className="badge" style={{
              background: 'rgba(52, 211, 153, 0.15)',
              color: 'var(--emerald)',
              border: '1px solid rgba(52, 211, 153, 0.4)'
            }}>
              <CheckCircle2 size={13} />
              SURVEYED
            </span>
          ) : (
            <span className="badge" style={{
              background: 'rgba(251, 191, 36, 0.15)',
              color: 'var(--amber)',
              border: '1px solid rgba(251, 191, 36, 0.4)'
            }}>
              <Sparkles size={12} />
              UNEXPLORED
            </span>
          )}
        </div>

        {/* Description (2-line compact visual preview) */}
        <p style={{
          color: 'var(--text-muted)',
          fontSize: '0.84rem',
          lineHeight: 1.45,
          marginBottom: '1rem',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {location.description}
        </p>
      </div>

      {/* Action Buttons */}
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleOpenExplorer();
          }}
          className="btn btn-primary"
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            boxShadow: '0 0 15px var(--primary-glow)'
          }}
        >
          <Compass size={18} />
          Open 3D Scene Inspection View
        </button>

        <button
          onClick={handleInvestigateClick}
          disabled={scanning}
          className="btn btn-secondary btn-sm"
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.4rem',
            fontSize: '0.82rem'
          }}
        >
          {scanning ? (
            <>
              <Radar size={15} className="radar-sweep" />
              Scanning Scene...
            </>
          ) : (
            <>
              <Search size={14} />
              Quick Forensic Auto-Scan
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};