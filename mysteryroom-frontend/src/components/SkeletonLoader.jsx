import React from 'react';

export const SkeletonLoader = ({ count = 3, height = '180px' }) => {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '1.5rem',
      width: '100%'
    }}>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="glass-card"
          style={{
            height,
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{
            width: '40%',
            height: '20px',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            borderRadius: '6px'
          }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{
              width: '85%',
              height: '14px',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '4px'
            }} />
            <div style={{
              width: '65%',
              height: '14px',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '4px'
            }} />
          </div>
          <div style={{
            width: '100%',
            height: '36px',
            backgroundColor: 'rgba(255, 255, 255, 0.06)',
            borderRadius: '10px'
          }} />
        </div>
      ))}
    </div>
  );
};
