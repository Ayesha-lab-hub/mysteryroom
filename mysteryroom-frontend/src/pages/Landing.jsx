import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Live3DGameStage } from '../components/Live3DGameStage';
import {
  Search,
  ShieldCheck,
  KeyRound,
  FileCheck2,
  Sparkles,
  ArrowRight,
  User,
  Mail,
  Lock
} from 'lucide-react';

export const Landing = () => {
  const { isAuthenticated, login, register } = useAuth();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect to cases
  if (isAuthenticated) {
    return <Navigate to="/cases" replace />;
  }

  const validate = () => {
    const errs = {};
    if (!formData.username.trim()) {
      errs.username = 'Detective callsign / username is required';
    } else if (formData.username.length < 3) {
      errs.username = 'Callsign must be at least 3 characters';
    }

    if (!isLogin) {
      if (!formData.email.trim()) {
        errs.email = 'Department email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        errs.email = 'Please provide a valid email format';
      }
    }

    if (!formData.password) {
      errs.password = 'Security clearance password is required';
    } else if (formData.password.length < 6) {
      errs.password = 'Password must be at least 6 characters long';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || loading) return;

    setLoading(true);
    try {
      if (isLogin) {
        await login(formData.username, formData.password);
      } else {
        await register(formData.username, formData.email, formData.password);
      }
      navigate('/cases');
    } catch (err) {
      // Error is toasted in AuthContext
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2.5rem 1rem'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
        gap: '2.25rem',
        alignItems: 'center'
      }}>
        {/* Left Side: Animated Hero Showcase */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        >
          {/* Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            background: 'rgba(124, 92, 255, 0.15)',
            border: '1px solid rgba(124, 92, 255, 0.4)',
            borderRadius: '9999px',
            width: 'fit-content',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-tech)',
            color: 'var(--cyan)'
          }}>
            <Sparkles size={16} />
            IMMERSIVE CSI INVESTIGATION PLATFORM
          </div>

          {/* Logo & Headline */}
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: '0.04em'
          }}>
            UNRAVEL THE <br />
            <span style={{
              background: 'linear-gradient(135deg, var(--primary), var(--secondary), var(--cyan))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 30px var(--primary-glow)'
            }}>
              PERFECT CRIME.
            </span>
          </h1>

          <p style={{
            fontSize: '0.98rem',
            color: 'var(--text-light)',
            maxWidth: '520px',
            lineHeight: 1.55
          }}>
            Sweep 3D crime scenes with flashlights, scrub live CCTV cameras, snoop hacked phones, and crack hardware locks.
          </p>

          {/* Live 3D Picturized Game Stage Playing on Home Page */}
          <Live3DGameStage
            variant="trailer"
            caseNumber="CASE #001"
            onQuickPlay={async () => {
              if (loading) return;
              setLoading(true);
              try {
                await login('detective', 'password123');
                navigate('/cases');
              } finally {
                setLoading(false);
              }
            }}
          />
        </motion.div>

        {/* Right Side: Auth Glass Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-card"
          style={{
            padding: '2.5rem',
            maxWidth: '460px',
            width: '100%',
            margin: '0 auto',
            border: '1px solid var(--glass-border-hover)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(124, 92, 255, 0.2)'
          }}
        >
          <div className="glass-card-glow" />

          {/* Toggle Switch */}
          <div style={{
            display: 'flex',
            backgroundColor: 'rgba(15, 12, 41, 0.7)',
            borderRadius: 'var(--radius-md)',
            padding: '0.35rem',
            marginBottom: '2rem',
            border: '1px solid var(--glass-border)'
          }}>
            <button
              type="button"
              onClick={() => { setIsLogin(true); setErrors({}); }}
              style={{
                flex: 1,
                padding: '0.65rem 0',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.85rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                backgroundColor: isLogin ? 'var(--primary)' : 'transparent',
                color: isLogin ? '#FFFFFF' : 'var(--text-muted)',
                boxShadow: isLogin ? '0 2px 10px var(--primary-glow)' : 'none'
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setIsLogin(false); setErrors({}); }}
              style={{
                flex: 1,
                padding: '0.65rem 0',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.85rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                backgroundColor: !isLogin ? 'var(--primary)' : 'transparent',
                color: !isLogin ? '#FFFFFF' : 'var(--text-muted)',
                boxShadow: !isLogin ? '0 2px 10px var(--primary-glow)' : 'none'
              }}
            >
              Issue Badge
            </button>
          </div>

          <div style={{ marginBottom: '1.25rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', color: '#FFFFFF', marginBottom: '0.35rem' }}>
              {isLogin ? 'Detective Clearance' : 'New Investigator'}
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {isLogin
                ? '1-Tap Instant Play or sign in below'
                : 'Register your identification with the Detective Bureau'}
            </p>
          </div>

          {/* 1-Tap Instant Guest Play Button (Play Store style!) */}
          {isLogin && (
            <button
              type="button"
              disabled={loading}
              onClick={async () => {
                setLoading(true);
                try {
                  await login('detective', 'password123');
                  navigate('/cases');
                } finally {
                  setLoading(false);
                }
              }}
              className="btn btn-primary btn-lg"
              style={{
                width: '100%',
                marginBottom: '1.25rem',
                background: 'linear-gradient(135deg, #10b981, #0ea5e9)',
                boxShadow: '0 6px 24px rgba(16, 185, 129, 0.4)',
                fontSize: '0.95rem',
                gap: '0.5rem'
              }}
            >
              ▶ 1-Tap Instant Play (Demo Detective)
            </button>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <User size={14} color="var(--cyan)" /> Detective Callsign
              </label>
              <input
                type="text"
                placeholder="e.g. sherlock"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="form-input"
              />
              {errors.username && <span className="form-error">{errors.username}</span>}
            </div>

            <AnimatePresence>
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="form-group"
                >
                  <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Mail size={14} color="var(--cyan)" /> Official Email
                  </label>
                  <input
                    type="email"
                    placeholder="detective@bureau.org"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="form-input"
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Lock size={14} color="var(--cyan)" /> Security Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="form-input"
              />
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: '0.75rem' }}
            >
              {loading ? (
                'Authenticating...'
              ) : (
                <>
                  {isLogin ? 'Access Case Files' : 'Register Detective'}
                  <ArrowRight size={18} />
                </>
              )}
            </button>

            {isLogin && (
              <div style={{
                marginTop: '1.25rem',
                padding: '0.65rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(34, 211, 238, 0.08)',
                border: '1px dashed rgba(34, 211, 238, 0.3)',
                fontSize: '0.75rem',
                color: 'var(--cyan)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span>Demo: <strong>detective</strong> / <strong>password123</strong></span>
                <button
                  type="button"
                  onClick={() => setFormData({ username: 'detective', email: '', password: 'password123' })}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#FFFFFF',
                    textDecoration: 'underline',
                    cursor: 'pointer',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}
                >
                  Auto-Fill
                </button>
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  );
};
