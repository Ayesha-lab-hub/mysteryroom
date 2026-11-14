import React from 'react';
import { SearchX } from 'lucide-react';

export const EmptyState = ({
  icon = <SearchX size={44} color="var(--primary)" />,
  title = "No Records Found",
  description = "No items match your criteria or nothing has been discovered yet.",
  action
}) => {
  return (
    <div className="glass-card" style={{
      textAlign: 'center',
      padding: '3.5rem 2rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '1.5rem 0'
    }}>
      <div style={{
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        backgroundColor: 'rgba(124, 92, 255, 0.1)',
        border: '1px solid rgba(124, 92, 255, 0.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1.25rem',
        boxShadow: '0 0 20px rgba(124, 92, 255, 0.2)'
      }}>
        {icon}
      </div>
      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#FFFFFF' }}>
        {title}
      </h3>
      <p style={{
        maxWidth: '450px',
        color: 'var(--text-muted)',
        fontSize: '0.9rem',
        marginBottom: action ? '1.5rem' : '0'
      }}>
        {description}
      </p>
      {action && <div>{action}</div>}
    </div>
  );
};
