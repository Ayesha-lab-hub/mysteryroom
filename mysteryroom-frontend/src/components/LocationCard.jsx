import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search, CheckCircle2, Radar } from 'lucide-react';

export const LocationCard = ({ location, onInvestigate }) => {
  const [scanning, setScanning] = useState(false);

  const handleInvestigateClick = async () => {
    setScanning(true);
    try {
      await onInvestigate(location.id);
    } finally {
      setScanning(false);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-card"
      style={{
        padding: '1.75rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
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
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            backgroundColor: location.visited ? 'rgba(52, 211, 153, 0.15)' : 'rgba(34, 211, 238, 0.15)',
            border: `1px solid ${location.visited ? 'rgba(52, 211, 153, 0.4)' : 'rgba(34, 211, 238, 0.4)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: location.visited ? 'var(--emerald)' : 'var(--cyan)'
          }}>
            <MapPin size={22} />
          </div>

          {location.visited ? (
            <span className="badge" style={{
              background: 'rgba(52, 211, 153, 0.15)',
              color: 'var(--emerald)',
              border: '1px solid rgba(52, 211, 153, 0.3)'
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

        {/* Title */}
        <h4 style={{ fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '0.6rem' }}>
          {location.name}
        </h4>

        {/* Description */}
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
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
              Scanning Scene...
            </>
          ) : (
            <>
              <Search size={16} />
              {location.visited ? 'Search Area Again' : 'Investigate Scene'}
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};
