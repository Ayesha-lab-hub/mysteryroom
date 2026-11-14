import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LocationThumbnail } from './ThemedThumbnails';
import { MapPin, Search, CheckCircle2, Radar } from 'lucide-react';
import { sfx } from '../utils/soundEffects';

export const LocationCard = ({ location, onInvestigate }) => {
  const [scanning, setScanning] = useState(false);

  const handleInvestigateClick = async () => {
    setScanning(true);
    sfx.playScan();
    try {
      await onInvestigate(location.id);
    } finally {
      setScanning(false);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass-card"
      style={{
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        border: location.visited ? '1px solid rgba(52, 211, 153, 0.3)' : '1px solid var(--glass-border)'
      }}
    >
      <div className="glass-card-glow" />

      <div>
        {/* Themed Scene Thumbnail Vector Art */}
        <div style={{ position: 'relative' }}>
          <LocationThumbnail name={location.name} />
          {scanning && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: '1rem',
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
          marginBottom: '0.85rem'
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
              background: 'rgba(255, 255, 255, 0.08)',
              color: 'var(--text-light)',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}>
              UNEXPLORED
            </span>
          )}
        </div>

        {/* Description */}
        <p style={{ color: 'var(--text-muted)', fontSize: '0.885rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
          {location.description}
        </p>
      </div>

      {/* Action Button */}
      <div style={{ marginTop: 'auto' }}>
        <button
          onClick={handleInvestigateClick}
          disabled={scanning}
          className={`btn ${location.visited ? 'btn-secondary' : 'btn-accent'}`}
          style={{ width: '100%' }}
        >
          {scanning ? (
            <>
              <Radar size={18} className="radar-sweep" />
              Scanning Crime Scene...
            </>
          ) : (
            <>
              <Search size={16} />
              {location.visited ? 'Survey Scene Again' : 'Investigate Scene (Forensic Scan)'}
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};
