import React from 'react';

export const ProgressBar = ({ percentage = 0, label = "Case Completion" }) => {
  const clamped = Math.min(100, Math.max(0, percentage));

  return (
    <div style={{ width: '100%' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '0.4rem',
        fontSize: '0.8rem',
        fontFamily: 'var(--font-tech)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em'
      }}>
        <span style={{ color: 'var(--text-light)', fontWeight: 600 }}>{label}</span>
        <span style={{
          color: clamped === 100 ? 'var(--emerald)' : 'var(--cyan)',
          fontWeight: 700,
          textShadow: `0 0 10px ${clamped === 100 ? 'var(--emerald-glow)' : 'var(--cyan-glow)'}`
        }}>
          {clamped}%
        </span>
      </div>

      <div style={{
        width: '100%',
        height: '10px',
        backgroundColor: 'rgba(15, 12, 41, 0.7)',
        borderRadius: '9999px',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        position: 'relative',
        boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.5)'
      }}>
        <div
          style={{
            height: '100%',
            width: `${clamped}%`,
            background: clamped === 100
              ? 'linear-gradient(90deg, #10b981, #34d399)'
              : 'linear-gradient(90deg, var(--primary), var(--secondary), var(--cyan))',
            borderRadius: '9999px',
            transition: 'width 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: `0 0 12px ${clamped === 100 ? 'var(--emerald-glow)' : 'var(--primary-glow)'}`
          }}
        />
      </div>
    </div>
  );
};
