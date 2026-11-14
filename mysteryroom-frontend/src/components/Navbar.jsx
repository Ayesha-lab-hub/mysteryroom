import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, FolderGit2, History, LogOut, ShieldCheck, User, Volume2, VolumeX } from 'lucide-react';
import { sfx } from '../utils/soundEffects';

export const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const [muted, setMuted] = React.useState(false);

  const toggleSound = () => {
    const isM = sfx.toggleMute();
    setMuted(isM);
  };

  if (!isAuthenticated) return null;

  const isActive = (path) => location.pathname === path;

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(15, 12, 41, 0.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--glass-border)',
      padding: '0.85rem 0'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        {/* Brand Logo */}
        <Link to="/cases" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px var(--primary-glow)'
          }}>
            <Search size={22} color="#FFFFFF" strokeWidth={2.5} />
          </div>
          <div>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.25rem',
              fontWeight: 900,
              letterSpacing: '0.08em',
              background: 'linear-gradient(135deg, #FFFFFF 30%, #22D3EE)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 20px rgba(34, 211, 238, 0.4)'
            }}>
              MYSTERYROOM
            </span>
            <span style={{
              display: 'block',
              fontSize: '0.65rem',
              fontFamily: 'var(--font-tech)',
              color: 'var(--cyan)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginTop: '-2px'
            }}>
              Detective Bureau
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Link
            to="/cases"
            className="btn btn-sm"
            style={{
              background: isActive('/cases') ? 'rgba(124, 92, 255, 0.25)' : 'transparent',
              borderColor: isActive('/cases') ? 'var(--primary)' : 'transparent',
              color: isActive('/cases') ? '#FFFFFF' : 'var(--text-light)',
            }}
          >
            <FolderGit2 size={16} />
            Cases
          </Link>

          <Link
            to="/history"
            className="btn btn-sm"
            style={{
              background: isActive('/history') ? 'rgba(124, 92, 255, 0.25)' : 'transparent',
              borderColor: isActive('/history') ? 'var(--primary)' : 'transparent',
              color: isActive('/history') ? '#FFFFFF' : 'var(--text-light)',
            }}
          >
            <History size={16} />
            History
          </Link>
        </nav>

        {/* User Badge & Logout */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.35rem 0.85rem',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--glass-border)',
            borderRadius: '9999px',
          }}>
            <div style={{
              width: '26px',
              height: '26px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--cyan), var(--primary))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: '0.75rem',
              fontWeight: 700
            }}>
              {user?.username ? user.username.charAt(0).toUpperCase() : 'D'}
            </div>
            <div style={{ lineHeight: 1.1 }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#FFFFFF' }}>
                Det. {user?.username}
              </div>
              <div style={{ fontSize: '0.65rem', color: 'var(--cyan)', fontFamily: 'var(--font-tech)' }}>
                {user?.role || 'PLAYER'}
              </div>
            </div>
          </div>

          {/* SFX Mute Toggle */}
          <button
            onClick={toggleSound}
            className="btn btn-secondary btn-sm"
            title={muted ? "Unmute Audio Effects" : "Mute Audio Effects"}
            style={{ padding: '0.45rem', borderRadius: '50%' }}
          >
            {muted ? <VolumeX size={16} color="var(--coral)" /> : <Volume2 size={16} color="var(--emerald)" />}
          </button>

          <button
            onClick={logout}
            className="btn btn-secondary btn-sm"
            title="Sign Out"
            style={{
              padding: '0.45rem 0.85rem',
              borderColor: 'rgba(251, 113, 133, 0.4)',
              color: 'var(--coral)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <LogOut size={16} color="var(--coral)" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
};
