import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '48px',
            height: '48px',
            border: '3px solid rgba(124, 92, 255, 0.2)',
            borderTopColor: '#7C5CFF',
            borderRadius: '50%',
            animation: 'radarScan 1s linear infinite',
            margin: '0 auto 1rem auto'
          }} />
          <p style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-light)', letterSpacing: '0.05em' }}>
            AUTHENTICATING DETECTIVE...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return children;
};
