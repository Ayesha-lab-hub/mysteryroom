import React, { useEffect, useState } from 'react';

export const ScoreGauge = ({ score = 0, size = 180, strokeWidth = 12 }) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const steps = 40;
    const increment = score / steps;
    const interval = duration / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.round(start));
      }
    }, interval);

    return () => clearInterval(timer);
  }, [score]);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  let gaugeColor = '#34D399'; // Emerald
  let glowColor = 'rgba(52, 211, 153, 0.5)';
  let grade = 'MASTER DETECTIVE';

  if (score < 50) {
    gaugeColor = '#FB7185'; // Coral
    glowColor = 'rgba(251, 113, 133, 0.5)';
    grade = 'CASE UNSOLVED';
  } else if (score < 80) {
    gaugeColor = '#FBBF24'; // Amber
    glowColor = 'rgba(251, 191, 36, 0.5)';
    grade = 'APPRENTICE SLEUTH';
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          {/* Background circle track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Animated progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={gaugeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            style={{
              transition: 'stroke-dashoffset 0.8s ease-out',
              filter: `drop-shadow(0 0 10px ${glowColor})`,
            }}
          />
        </svg>

        {/* Center score readout */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center'
        }}>
          <div style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '2.5rem',
            fontWeight: 900,
            lineHeight: 1,
            color: '#FFFFFF',
            textShadow: `0 0 16px ${glowColor}`
          }}>
            {animatedScore}
          </div>
          <div style={{
            fontSize: '0.75rem',
            fontFamily: 'var(--font-tech)',
            color: 'var(--text-light)',
            letterSpacing: '0.1em'
          }}>
            / 100 POINTS
          </div>
        </div>
      </div>

      <div style={{
        marginTop: '0.75rem',
        fontFamily: 'var(--font-heading)',
        fontSize: '0.875rem',
        fontWeight: 700,
        color: gaugeColor,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        textShadow: `0 0 10px ${glowColor}`
      }}>
        {grade}
      </div>
    </div>
  );
};
