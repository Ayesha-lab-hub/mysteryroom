import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, Volume2, VolumeX, ChevronDown, ChevronUp, Bell, RefreshCw, ShieldAlert } from 'lucide-react';
import { sfx } from '../utils/soundEffects';

const INITIAL_MESSAGES = [
  { id: 1, sender: "DISPATCH HQ", time: "21:50", text: "All units on engineering block: SmartAttend prototype drive confirmed missing from Lab 3.", priority: "CRITICAL" },
  { id: 2, sender: "OFFICER 14", time: "21:55", text: "Security team on scene. Master key and keycard logs are being extracted now.", priority: "UPDATE" },
  { id: 3, sender: "SURVEILLANCE", time: "22:04", text: "North gate CCTV reports vehicle leaving at high speed at 21:58. Check the parking cameras.", priority: "CLUE" },
];

const DISPATCH_HINTS = [
  "DISPATCH HQ: Check Hamza's lab desk drawer PIN. He often uses project milestone dates written on the whiteboard.",
  "DETECTIVE WIRE: Hamza claimed he was asleep at home by 6:30 PM. Check campus café transactions around 10 PM!",
  "CYBER FORENSICS: Decryption password for Hamza's mailbox combines his pet bird's name with the current year (2024).",
  "DISPATCH HQ: The corporate buyout bounty for the USB prototype was offered by TechNova Solutions.",
  "DETECTIVE WIRE: Dr. Kamran Shah's presence at the Dean's dinner banquet has verified alibi receipts in his office.",
];

export const RadioChatter = () => {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Stream random police chatter transmission every 35 seconds
    const interval = setInterval(() => {
      const randomHint = DISPATCH_HINTS[Math.floor(Math.random() * DISPATCH_HINTS.length)];
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      const newMsg = {
        id: Date.now(),
        sender: "POLICE WIRE",
        time: timeStr,
        text: randomHint,
        priority: "CLUE"
      };

      setMessages(prev => [newMsg, ...prev.slice(0, 7)]);
      setUnreadCount(c => c + 1);
      sfx.playRadioStatic();
    }, 38000);

    return () => clearInterval(interval);
  }, []);

  const handleRequestTransmission = () => {
    sfx.playRadioStatic();
    const randomHint = DISPATCH_HINTS[Math.floor(Math.random() * DISPATCH_HINTS.length)];
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newMsg = {
      id: Date.now(),
      sender: "DISPATCH HQ",
      time: timeStr,
      text: randomHint,
      priority: "INTEL"
    };

    setMessages(prev => [newMsg, ...prev.slice(0, 7)]);
    setUnreadCount(0);
  };

  const toggleMute = () => {
    const muted = sfx.toggleMute();
    setIsMuted(muted);
  };

  const latestMessage = messages[0];

  return (
    <div style={{
      position: 'fixed',
      bottom: '1rem',
      right: '1.25rem',
      zIndex: 40,
      maxWidth: '420px',
      width: 'calc(100vw - 2.5rem)',
    }}>
      {/* Expanded Chatter Log */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="glass-card"
            style={{
              padding: '1.25rem',
              marginBottom: '0.5rem',
              maxHeight: '340px',
              overflowY: 'auto',
              border: '1px solid rgba(34, 211, 238, 0.4)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7), 0 0 20px var(--cyan-glow)'
            }}
          >
            <div className="glass-card-glow" />

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.85rem',
              borderBottom: '1px solid var(--glass-border)',
              paddingBottom: '0.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--cyan)' }}>
                <Radio size={16} />
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', fontWeight: 700 }}>
                  BUREAU POLICE WIRE FEED
                </span>
              </div>
              <button
                onClick={handleRequestTransmission}
                className="btn btn-secondary btn-sm"
                style={{ padding: '0.25rem 0.6rem', fontSize: '0.7rem', gap: '0.25rem' }}
                title="Request Wire Intercept"
              >
                <RefreshCw size={12} /> Intercept
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  style={{
                    backgroundColor: 'rgba(15, 12, 41, 0.7)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.6rem 0.8rem',
                    fontSize: '0.8rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                    <span style={{
                      fontFamily: 'var(--font-tech)',
                      fontWeight: 700,
                      color: msg.priority === 'CRITICAL' ? 'var(--coral)' : 'var(--cyan)',
                      fontSize: '0.75rem'
                    }}>
                      [{msg.sender}]
                    </span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {msg.time}
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-light)', lineHeight: 1.4, margin: 0 }}>
                    {msg.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Collapsed Radio Bar Pill */}
      <div
        className="glass-card"
        style={{
          padding: '0.65rem 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          border: '1px solid rgba(34, 211, 238, 0.5)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.6), 0 0 15px var(--cyan-glow)',
          backgroundColor: 'rgba(15, 12, 41, 0.85)',
          backdropFilter: 'blur(20px)',
          borderRadius: 'var(--radius-md)'
        }}
      >
        {/* Blinking Live Indicator */}
        <div
          onClick={() => { setIsExpanded(!isExpanded); setUnreadCount(0); }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', cursor: 'pointer', flexGrow: 1, overflow: 'hidden' }}
        >
          <div style={{
            position: 'relative',
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: '#ef4444',
            boxShadow: '0 0 8px #ef4444',
            flexShrink: 0
          }} />

          {/* Equalizer Bars Simulation */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '14px', flexShrink: 0 }}>
            <div style={{ width: '3px', height: '60%', backgroundColor: 'var(--cyan)', animation: 'pulseGlow 1s infinite alternate' }} />
            <div style={{ width: '3px', height: '100%', backgroundColor: 'var(--cyan)', animation: 'pulseGlow 0.7s infinite alternate' }} />
            <div style={{ width: '3px', height: '40%', backgroundColor: 'var(--cyan)', animation: 'pulseGlow 1.2s infinite alternate' }} />
          </div>

          <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            <span style={{ fontFamily: 'var(--font-tech)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--cyan)', marginRight: '0.4rem' }}>
              WIRE CHATTER:
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
              {latestMessage ? latestMessage.text : "Scanning departmental frequencies..."}
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
          <button
            onClick={toggleMute}
            className="btn btn-secondary btn-sm"
            style={{ padding: '0.35rem', borderRadius: '50%' }}
            title={isMuted ? "Unmute Sound" : "Mute Sound"}
          >
            {isMuted ? <VolumeX size={14} color="var(--coral)" /> : <Volume2 size={14} color="var(--emerald)" />}
          </button>

          <button
            onClick={() => { setIsExpanded(!isExpanded); setUnreadCount(0); }}
            className="btn btn-secondary btn-sm"
            style={{ padding: '0.35rem', borderRadius: '50%' }}
            title={isExpanded ? "Minimize Chatter" : "Open Wire Transmissions"}
          >
            {isExpanded ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
};
