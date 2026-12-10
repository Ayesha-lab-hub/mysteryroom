import React from 'react';

// Large Case Hero Banner for Case #001: The Missing Prototype
export const CaseHeroBanner = ({ title = "The Missing Prototype", caseNumber = "CASE #001" }) => {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '240px',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      marginBottom: '1.5rem',
      background: 'linear-gradient(135deg, #0b092b 0%, #1c1547 50%, #2f1345 100%)',
      border: '1px solid rgba(124, 92, 255, 0.4)',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.6), inset 0 0 50px rgba(124, 92, 255, 0.2)'
    }}>
      {/* SVG Background Artwork */}
      <svg
        viewBox="0 0 1000 240"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      >
        <defs>
          <linearGradient id="neonCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7C5CFF" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="neonPink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF5CA8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FB7185" stopOpacity="0.2" />
          </linearGradient>
          <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(34, 211, 238, 0.08)" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Cyber grid */}
        <rect width="1000" height="240" fill="url(#grid)" />

        {/* Ambient lighting glows */}
        <circle cx="200" cy="120" r="140" fill="#7C5CFF" opacity="0.2" filter="blur(40px)" />
        <circle cx="800" cy="100" r="130" fill="#FF5CA8" opacity="0.2" filter="blur(40px)" />

        {/* Digital Binary Flow lines */}
        <text x="50" y="45" fill="rgba(34, 211, 238, 0.2)" fontFamily="monospace" fontSize="11">
          01010011 01001101 01000001 01010010 01010100 01000001 01010100 01010100 01000101 01001110 01000100
        </text>
        <text x="50" y="65" fill="rgba(34, 211, 238, 0.15)" fontFamily="monospace" fontSize="10">
          SYSTEM_BREACH_DETECTED // LAB_3_OFFLINE // SECURITY_LOG_RFID_4092 // CORRUPTED_SECTORS
        </text>

        {/* Holographic Glowing USB Prototype Graphic */}
        <g transform="translate(730, 45)">
          {/* Hologram Aura */}
          <rect x="0" y="15" width="130" height="65" rx="10" fill="url(#neonPink)" opacity="0.3" filter="blur(10px)" />
          {/* USB Metal Connector */}
          <rect x="130" y="28" width="45" height="38" rx="4" fill="#94A3B8" stroke="#22D3EE" strokeWidth="2" />
          <rect x="145" y="36" width="10" height="8" rx="2" fill="#0F0C29" />
          <rect x="145" y="50" width="10" height="8" rx="2" fill="#0F0C29" />
          {/* USB Body */}
          <rect x="0" y="15" width="130" height="65" rx="12" fill="#18133b" stroke="#FF5CA8" strokeWidth="3" />
          {/* LED activity light */}
          <circle cx="25" cy="48" r="5" fill="#22D3EE" />
          <text x="42" y="52" fill="#FFFFFF" fontFamily="var(--font-heading)" fontSize="13" fontWeight="bold">
            SMARTATTEND
          </text>
          <text x="42" y="66" fill="#22D3EE" fontFamily="monospace" fontSize="9">
            ENCRYPTED v4.2
          </text>
        </g>

        {/* Forensic Magnifying Loupe Overlay */}
        <g transform="translate(640, 50)">
          <circle cx="60" cy="60" r="48" fill="none" stroke="#22D3EE" strokeWidth="3" opacity="0.7" />
          <circle cx="60" cy="60" r="42" fill="rgba(34, 211, 238, 0.05)" />
          <line x1="95" y1="95" x2="135" y2="135" stroke="#22D3EE" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
          {/* Fingerprint inside lens */}
          <path
            d="M 45 60 A 15 15 0 0 1 75 60 A 15 15 0 0 1 45 60 M 40 60 A 20 20 0 0 1 80 60 M 35 60 A 25 25 0 0 1 85 60"
            fill="none"
            stroke="#FF5CA8"
            strokeWidth="2"
            opacity="0.6"
          />
        </g>
      </svg>

      {/* Diagonal Neon Crime Scene Tape Ribbon */}
      <div style={{
        position: 'absolute',
        top: '22px',
        right: '-45px',
        transform: 'rotate(22deg)',
        backgroundColor: '#FBBF24',
        color: '#0B092B',
        fontFamily: 'var(--font-heading)',
        fontWeight: 900,
        fontSize: '0.75rem',
        letterSpacing: '0.2em',
        padding: '0.35rem 3.5rem',
        boxShadow: '0 4px 15px rgba(251, 191, 36, 0.6)',
        zIndex: 2,
        userSelect: 'none'
      }}>
        CRIME SCENE // DO NOT CROSS // {caseNumber}
      </div>

      {/* Floating Foreground Title Overlay */}
      <div style={{
        position: 'absolute',
        bottom: '1.25rem',
        left: '1.75rem',
        zIndex: 3
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.25rem 0.75rem',
          borderRadius: '9999px',
          backgroundColor: 'rgba(34, 211, 238, 0.2)',
          border: '1px solid var(--cyan)',
          color: 'var(--cyan)',
          fontFamily: 'var(--font-tech)',
          fontSize: '0.75rem',
          fontWeight: 700,
          marginBottom: '0.5rem',
          boxShadow: '0 0 12px var(--cyan-glow)'
        }}>
          ACTIVE CRIME INVESTIGATION
        </div>
        <h2 style={{
          fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
          fontWeight: 900,
          color: '#FFFFFF',
          textShadow: '0 2px 15px rgba(0, 0, 0, 0.8), 0 0 20px var(--primary-glow)'
        }}>
          {title}
        </h2>
      </div>
    </div>
  );
};

// Location-specific rich thumbnails
export const LocationThumbnail = ({ name = "" }) => {
  const normalized = name.toLowerCase();

  if (normalized.includes('vault')) {
    return (
      <div style={{
        width: '100%',
        height: '110px',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #050a1a, #0c1833)',
        marginBottom: '1rem',
        position: 'relative',
        border: '1px solid rgba(34, 211, 238, 0.4)'
      }}>
        <svg viewBox="0 0 300 110" style={{ width: '100%', height: '100%' }}>
          <rect x="20" y="15" width="80" height="80" rx="4" fill="#030712" stroke="#22d3ee" strokeWidth="2" />
          <circle cx="35" cy="30" r="3" fill="#ef4444" />
          <circle cx="45" cy="30" r="3" fill="#ef4444" />
          <text x="30" y="55" fill="#f43f5e" fontFamily="monospace" fontSize="8" fontWeight="bold">RANSOMWARE</text>
          <text x="30" y="68" fill="#fda4af" fontFamily="monospace" fontSize="7">LOCKED @ 01:58</text>
          <rect x="130" y="20" width="140" height="70" rx="6" fill="#0f172a" stroke="#ef4444" strokeWidth="2" />
          <text x="145" y="45" fill="#ef4444" fontFamily="monospace" fontSize="11" fontWeight="bold">VAULT BLACKOUT</text>
          <text x="145" y="62" fill="#fde047" fontFamily="monospace" fontSize="9">PAYLOAD: 5 BITCOIN</text>
        </svg>
      </div>
    );
  }

  if (normalized.includes('breaker')) {
    return (
      <div style={{
        width: '100%',
        height: '110px',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #1c1004, #2b1807)',
        marginBottom: '1rem',
        position: 'relative',
        border: '1px solid rgba(251, 191, 36, 0.4)'
      }}>
        <svg viewBox="0 0 300 110" style={{ width: '100%', height: '100%' }}>
          <rect x="25" y="15" width="100" height="80" rx="4" fill="#18181b" stroke="#f59e0b" strokeWidth="2" />
          <text x="35" y="35" fill="#f59e0b" fontFamily="monospace" fontSize="9" fontWeight="bold">BREAKER #4</text>
          <rect x="40" y="45" width="70" height="30" rx="3" fill="#450a0a" stroke="#ef4444" strokeWidth="1.5" />
          <text x="48" y="65" fill="#ef4444" fontFamily="monospace" fontSize="10" fontWeight="bold">TRIPPED OFF</text>
          <text x="150" y="45" fill="#f59e0b" fontFamily="monospace" fontSize="14" fontWeight="bold">⚡ 10,000V</text>
          <text x="150" y="65" fill="#fbbf24" fontFamily="monospace" fontSize="9">OVERRIDE: ZAYN</text>
        </svg>
      </div>
    );
  }

  if (normalized.includes('cyber')) {
    return (
      <div style={{
        width: '100%',
        height: '110px',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #140924, #220f38)',
        marginBottom: '1rem',
        position: 'relative',
        border: '1px solid rgba(168, 85, 247, 0.4)'
      }}>
        <svg viewBox="0 0 300 110" style={{ width: '100%', height: '100%' }}>
          <rect x="30" y="20" width="110" height="70" rx="5" fill="#030712" stroke="#a855f7" strokeWidth="2" />
          <text x="40" y="45" fill="#c084fc" fontFamily="monospace" fontSize="9" fontWeight="bold">PEN-TEST RIG</text>
          <text x="40" y="60" fill="#34d399" fontFamily="monospace" fontSize="8">&gt; 127.0.0.1 LOCAL</text>
          <text x="160" y="45" fill="#a855f7" fontFamily="monospace" fontSize="12" fontWeight="bold">CYBER DEFENSE</text>
          <text x="160" y="65" fill="#e9d5ff" fontFamily="monospace" fontSize="9">PROF. VANCE LAB</text>
        </svg>
      </div>
    );
  }

  if (normalized.includes('basement') || normalized.includes('hub')) {
    return (
      <div style={{
        width: '100%',
        height: '110px',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #061712, #0a261d)',
        marginBottom: '1rem',
        position: 'relative',
        border: '1px solid rgba(52, 211, 153, 0.4)'
      }}>
        <svg viewBox="0 0 300 110" style={{ width: '100%', height: '100%' }}>
          <rect x="25" y="15" width="80" height="80" rx="4" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
          <text x="35" y="38" fill="#34d399" fontFamily="monospace" fontSize="8" fontWeight="bold">LOCKER</text>
          <rect x="40" y="48" width="50" height="30" rx="2" fill="#020617" stroke="#34d399" />
          <text x="45" y="66" fill="#fde047" fontFamily="monospace" fontSize="8">ENCRYPTED</text>
          <text x="125" y="40" fill="#10b981" fontFamily="monospace" fontSize="11" fontWeight="bold">NETWORK HUB</text>
          <text x="125" y="58" fill="#6ee7b7" fontFamily="monospace" fontSize="8">FIBER VAULT CONDUIT</text>
          <text x="125" y="72" fill="#f59e0b" fontFamily="monospace" fontSize="8">PORT: 8044</text>
        </svg>
      </div>
    );
  }

  if (normalized.includes('lab')) {
    // Computer Lab 3 Artwork
    return (
      <div style={{
        width: '100%',
        height: '110px',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #0e1e38, #162447)',
        marginBottom: '1rem',
        position: 'relative',
        border: '1px solid rgba(34, 211, 238, 0.3)'
      }}>
        <svg viewBox="0 0 300 110" style={{ width: '100%', height: '100%' }}>
          {/* Workstations */}
          <rect x="25" y="25" width="70" height="45" rx="5" fill="#0d1117" stroke="#22D3EE" strokeWidth="2" />
          <rect x="32" y="32" width="56" height="30" fill="#052e16" />
          <text x="36" y="44" fill="#34D399" fontFamily="monospace" fontSize="7">&gt; git clone</text>
          <text x="36" y="54" fill="#34D399" fontFamily="monospace" fontSize="7">&gt; USB ERR!</text>
          {/* Whiteboard */}
          <rect x="120" y="15" width="85" height="55" rx="3" fill="#f8fafc" opacity="0.9" stroke="#94a3b8" strokeWidth="2" />
          <text x="127" y="32" fill="#ef4444" fontFamily="sans-serif" fontSize="7" fontWeight="bold">DEMO: 24/09</text>
          <text x="127" y="45" fill="#1e293b" fontFamily="sans-serif" fontSize="7">Hamza's pet: falcon</text>
          {/* Server Rack LEDs */}
          <rect x="235" y="10" width="45" height="85" rx="4" fill="#1e1b4b" stroke="#7C5CFF" strokeWidth="2" />
          <circle cx="245" cy="25" r="3" fill="#22D3EE" />
          <circle cx="255" cy="25" r="3" fill="#34D399" />
          <circle cx="265" cy="25" r="3" fill="#FF5CA8" />
          <circle cx="245" cy="40" r="3" fill="#34D399" />
          <circle cx="255" cy="40" r="3" fill="#FBBF24" />
        </svg>
      </div>
    );
  }

  if (normalized.includes('café') || normalized.includes('cafe')) {
    // Campus Café Artwork
    return (
      <div style={{
        width: '100%',
        height: '110px',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #3b1e16, #21120f)',
        marginBottom: '1rem',
        position: 'relative',
        border: '1px solid rgba(251, 191, 36, 0.4)'
      }}>
        <svg viewBox="0 0 300 110" style={{ width: '100%', height: '100%' }}>
          {/* Neon Coffee Sign */}
          <text x="40" y="35" fill="#FBBF24" fontFamily="var(--font-heading)" fontSize="14" fontWeight="bold" filter="drop-shadow(0 0 6px rgba(251, 191, 36, 0.8))">
            CAMPUS CAFÉ
          </text>
          {/* Coffee Mug with Steam */}
          <path d="M 60 70 L 65 95 Q 85 98 105 95 L 110 70 Z" fill="#78350f" stroke="#FBBF24" strokeWidth="2" />
          <path d="M 108 75 Q 125 75 120 88 Q 115 95 105 92" fill="none" stroke="#FBBF24" strokeWidth="2" />
          {/* Steam curves */}
          <path d="M 75 65 Q 70 52 78 42 M 90 65 Q 98 50 92 40 M 100 65 Q 105 55 102 45" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" />
          {/* Café Register Receipt Tape */}
          <rect x="180" y="20" width="85" height="75" rx="3" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
          <line x1="190" y1="32" x2="255" y2="32" stroke="#78350f" strokeWidth="2" />
          <line x1="190" y1="45" x2="245" y2="45" stroke="#b45309" strokeWidth="1.5" />
          <line x1="190" y1="56" x2="250" y2="56" stroke="#b45309" strokeWidth="1.5" />
          <text x="190" y="74" fill="#dc2626" fontFamily="monospace" fontSize="8" fontWeight="bold">22:10 PM - PAID</text>
        </svg>
      </div>
    );
  }

  if (normalized.includes('parking')) {
    // Parking Area Artwork
    return (
      <div style={{
        width: '100%',
        height: '110px',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #091321, #131d2e)',
        marginBottom: '1rem',
        position: 'relative',
        border: '1px solid rgba(124, 92, 255, 0.4)'
      }}>
        <svg viewBox="0 0 300 110" style={{ width: '100%', height: '100%' }}>
          {/* Streetlight Glow */}
          <circle cx="60" cy="20" r="12" fill="#FBBF24" opacity="0.8" filter="blur(5px)" />
          <line x1="60" y1="20" x2="60" y2="95" stroke="#64748b" strokeWidth="3" />
          {/* Security CCTV Camera */}
          <rect x="210" y="20" width="35" height="18" rx="4" fill="#1e293b" stroke="#7C5CFF" strokeWidth="2" />
          <circle cx="218" cy="29" r="4" fill="#0284c7" />
          <circle cx="240" cy="24" r="2.5" fill="#ef4444" />
          <text x="210" y="50" fill="#ef4444" fontFamily="monospace" fontSize="7">&bull; REC 21:58</text>
          {/* Silver Sedan Car silhouette */}
          <path d="M 85 90 Q 95 72 120 70 L 155 70 Q 170 70 185 80 L 195 90 Z" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="108" cy="92" r="8" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.5" />
          <circle cx="172" cy="92" r="8" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  // Default / Faculty Office Artwork
  return (
    <div style={{
      width: '100%',
      height: '110px',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #19143b, #2a1645)',
      marginBottom: '1rem',
      position: 'relative',
      border: '1px solid rgba(56, 189, 248, 0.4)'
    }}>
      <svg viewBox="0 0 300 110" style={{ width: '100%', height: '100%' }}>
        {/* Bookshelf */}
        <rect x="20" y="15" width="90" height="80" rx="3" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2" />
        <rect x="30" y="25" width="12" height="40" fill="#dc2626" />
        <rect x="45" y="25" width="15" height="40" fill="#2563eb" />
        <rect x="63" y="25" width="10" height="40" fill="#16a34a" />
        <rect x="76" y="25" width="18" height="40" fill="#d97706" />
        {/* Desk Lamp */}
        <path d="M 160 90 L 170 50 L 185 55" fill="none" stroke="#FBBF24" strokeWidth="3" />
        <polygon points="180,45 205,52 195,65" fill="#f59e0b" />
        <circle cx="215" cy="65" r="25" fill="#fef08a" opacity="0.3" filter="blur(8px)" />
        {/* Faculty Dinner Invitation */}
        <rect x="225" y="30" width="55" height="60" rx="2" fill="#fff" opacity="0.9" stroke="#94a3b8" />
        <text x="232" y="45" fill="#0f172a" fontSize="6" fontWeight="bold">DEAN'S DINNER</text>
        <text x="232" y="58" fill="#475569" fontSize="5">DR. KAMRAN</text>
        <circle cx="265" cy="72" r="6" fill="#dc2626" />
      </svg>
    </div>
  );
};

// Rich Themed Suspect Avatar
export const SuspectAvatar = ({ name = "" }) => {
  const normalized = name.toLowerCase();

  if (normalized.includes('zayn')) {
    // Zayn Farooq: Network Admin with dark hair & server headset
    return (
      <div style={{
        width: '60px',
        height: '60px',
        borderRadius: '18px',
        background: 'linear-gradient(135deg, #059669, #0284c7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 18px rgba(16, 185, 129, 0.4)',
        position: 'relative',
        flexShrink: 0
      }}>
        <svg viewBox="0 0 60 60" style={{ width: '46px', height: '46px' }}>
          <path d="M 18 22 Q 30 8 42 22 Q 44 30 38 32 Q 30 18 22 32 Z" fill="#1e1b4b" />
          <circle cx="30" cy="28" r="14" fill="#fed7aa" />
          <circle cx="25" cy="27" r="1.6" fill="#0f172a" />
          <circle cx="35" cy="27" r="1.6" fill="#0f172a" />
          <line x1="26" y1="35" x2="34" y2="35" stroke="#334155" strokeWidth="1.2" />
          <path d="M 16 26 A 14 14 0 0 1 44 26" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
          <rect x="13" y="24" width="5" height="10" rx="2" fill="#38bdf8" />
          <line x1="15" y1="30" x2="24" y2="36" stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="24" cy="36" r="2" fill="#ef4444" />
          <path d="M 15 54 Q 30 40 45 54 Z" fill="#0f172a" />
        </svg>
      </div>
    );
  }

  if (normalized.includes('nadia')) {
    // Prof. Nadia Vance: Cybersecurity researcher with sharp glasses & purple hoodie
    return (
      <div style={{
        width: '60px',
        height: '60px',
        borderRadius: '18px',
        background: 'linear-gradient(135deg, #a855f7, #ec4899)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 18px rgba(168, 85, 247, 0.4)',
        position: 'relative',
        flexShrink: 0
      }}>
        <svg viewBox="0 0 60 60" style={{ width: '46px', height: '46px' }}>
          <path d="M 14 24 Q 30 6 46 24 L 46 42 Q 30 16 14 42 Z" fill="#3b0764" />
          <circle cx="30" cy="28" r="13" fill="#fde047" />
          <polygon points="20,24 28,24 26,29 20,29" fill="none" stroke="#0f172a" strokeWidth="1.5" />
          <polygon points="32,24 40,24 40,29 34,29" fill="none" stroke="#0f172a" strokeWidth="1.5" />
          <circle cx="24" cy="26" r="1.5" fill="#0f172a" />
          <circle cx="36" cy="26" r="1.5" fill="#0f172a" />
          <path d="M 26 35 Q 30 38 34 35" fill="none" stroke="#7e22ce" strokeWidth="1.2" />
          <path d="M 15 54 Q 30 42 45 54 Z" fill="#581c87" />
        </svg>
      </div>
    );
  }

  if (normalized.includes('bilal')) {
    // Bilal Ahmed: Electrical specialist with high-vis yellow vest & walkie talkie
    return (
      <div style={{
        width: '60px',
        height: '60px',
        borderRadius: '18px',
        background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 18px rgba(245, 158, 11, 0.4)',
        position: 'relative',
        flexShrink: 0
      }}>
        <svg viewBox="0 0 60 60" style={{ width: '46px', height: '46px' }}>
          <path d="M 17 22 Q 30 10 43 22 Z" fill="#451a03" />
          <circle cx="30" cy="28" r="14" fill="#fed7aa" />
          <circle cx="25" cy="27" r="1.6" fill="#0f172a" />
          <circle cx="35" cy="27" r="1.6" fill="#0f172a" />
          <path d="M 26 36 Q 30 38 34 36" fill="none" stroke="#78350f" strokeWidth="1.2" />
          <path d="M 14 54 Q 30 42 46 54 Z" fill="#1e293b" />
          <rect x="23" y="44" width="14" height="10" fill="#facc15" />
          <line x1="28" y1="44" x2="28" y2="54" stroke="#e2e8f0" strokeWidth="2" />
          <line x1="32" y1="44" x2="32" y2="54" stroke="#e2e8f0" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  if (normalized.includes('hamza')) {
    // Hamza Raza: Lab Assistant with badge and tech backpack
    return (
      <div style={{
        width: '60px',
        height: '60px',
        borderRadius: '18px',
        background: 'linear-gradient(135deg, #FF5CA8, #7C5CFF)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 18px rgba(255, 92, 168, 0.4)',
        position: 'relative',
        flexShrink: 0
      }}>
        <svg viewBox="0 0 60 60" style={{ width: '46px', height: '46px' }}>
          {/* Hair */}
          <path d="M 18 24 Q 30 10 42 24 Q 45 32 40 34 Q 30 20 20 34 Z" fill="#0f172a" />
          {/* Face */}
          <circle cx="30" cy="28" r="14" fill="#fed7aa" />
          {/* Glasses */}
          <rect x="20" y="24" width="8" height="6" rx="2" fill="none" stroke="#334155" strokeWidth="1.5" />
          <rect x="32" y="24" width="8" height="6" rx="2" fill="none" stroke="#334155" strokeWidth="1.5" />
          <line x1="28" y1="27" x2="32" y2="27" stroke="#334155" strokeWidth="1.5" />
          {/* Nervous eyes looking sideways */}
          <circle cx="26" cy="27" r="1.5" fill="#0f172a" />
          <circle cx="38" cy="27" r="1.5" fill="#0f172a" />
          {/* Mouth */}
          <path d="M 27 35 Q 30 33 33 35" fill="none" stroke="#334155" strokeWidth="1.2" />
          {/* Lab Coat / Shirt */}
          <path d="M 15 54 Q 30 40 45 54 Z" fill="#f8fafc" />
          {/* Lanyard */}
          <line x1="25" y1="44" x2="30" y2="52" stroke="#22D3EE" strokeWidth="2" />
          <line x1="35" y1="44" x2="30" y2="52" stroke="#22D3EE" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  if (normalized.includes('kamran')) {
    // Dr. Kamran Shah: Senior Professor with suit & glasses
    return (
      <div style={{
        width: '60px',
        height: '60px',
        borderRadius: '18px',
        background: 'linear-gradient(135deg, #22D3EE, #1e3a8a)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 18px rgba(34, 211, 238, 0.4)',
        position: 'relative',
        flexShrink: 0
      }}>
        <svg viewBox="0 0 60 60" style={{ width: '46px', height: '46px' }}>
          {/* Grey hair */}
          <path d="M 16 26 Q 30 8 44 26 Z" fill="#cbd5e1" />
          {/* Face */}
          <circle cx="30" cy="29" r="14" fill="#fde68a" />
          {/* Professor rimless glasses */}
          <rect x="20" y="26" width="9" height="6" rx="2" fill="none" stroke="#78716c" strokeWidth="1.2" />
          <rect x="31" y="26" width="9" height="6" rx="2" fill="none" stroke="#78716c" strokeWidth="1.2" />
          <line x1="29" y1="29" x2="31" y2="29" stroke="#78716c" strokeWidth="1.2" />
          <circle cx="24" cy="29" r="1.5" fill="#0f172a" />
          <circle cx="35" cy="29" r="1.5" fill="#0f172a" />
          {/* Mature beard stubble */}
          <path d="M 23 35 Q 30 42 37 35" fill="none" stroke="#a8a29e" strokeWidth="1.5" strokeDasharray="1,1" />
          {/* Formal Suit & Tie */}
          <path d="M 14 54 Q 30 42 46 54 Z" fill="#1e293b" />
          <polygon points="30,46 28,54 32,54" fill="#dc2626" />
        </svg>
      </div>
    );
  }

  // Sana Tariq: Tech student with headphones & hoodie
  return (
    <div style={{
      width: '60px',
      height: '60px',
      borderRadius: '18px',
      background: 'linear-gradient(135deg, #FBBF24, #FF5CA8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 18px rgba(251, 191, 36, 0.4)',
      position: 'relative',
      flexShrink: 0
    }}>
      <svg viewBox="0 0 60 60" style={{ width: '46px', height: '46px' }}>
        {/* Dark Long Hair */}
        <path d="M 14 26 Q 30 10 46 26 L 46 48 L 40 46 L 40 28 L 20 28 L 20 46 L 14 48 Z" fill="#09090b" />
        {/* Face */}
        <circle cx="30" cy="28" r="13" fill="#fed7aa" />
        {/* Eyes */}
        <circle cx="25" cy="27" r="1.6" fill="#09090b" />
        <circle cx="35" cy="27" r="1.6" fill="#09090b" />
        {/* Determined expression */}
        <line x1="26" y1="34" x2="34" y2="34" stroke="#713f12" strokeWidth="1.4" />
        {/* Tech Over-Ear Headphones */}
        <path d="M 16 28 A 15 15 0 0 1 44 28" fill="none" stroke="#22D3EE" strokeWidth="3" />
        <rect x="13" y="24" width="6" height="12" rx="3" fill="#22D3EE" />
        <rect x="41" y="24" width="6" height="12" rx="3" fill="#22D3EE" />
        {/* Hoodie */}
        <path d="M 15 54 Q 30 42 45 54 Z" fill="#4c1d95" />
      </svg>
    </div>
  );
};
