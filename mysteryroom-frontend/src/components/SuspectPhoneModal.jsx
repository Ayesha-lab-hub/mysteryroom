import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Modal } from './Modal';
import {
  Smartphone,
  MessageCircle,
  PhoneCall,
  Image as ImageIcon,
  CheckCheck,
  Wifi,
  BatteryCharging
} from 'lucide-react';
import { sfx } from '../utils/soundEffects';

export const SuspectPhoneModal = ({ isOpen, onClose, caseNumber = 'CASE #001' }) => {
  const [appTab, setAppTab] = useState('chats'); // 'chats' | 'calls' | 'photos'
  const [visibleCount, setVisibleCount] = useState(1);

  const isCase2 = caseNumber.includes('002');
  const isCase3 = caseNumber.includes('003');

  const chatMessages = isCase3
    ? [
        { from: 'them', sender: 'Rogue Drone Pilot', time: '23:45 PM', text: 'Copied Zoya’s badge in Security Room. Prefix 73 locked.' },
        { from: 'me', sender: 'Target Phone', time: '23:52 PM', text: 'Burn the cloner receipt (#91) in Chemistry Wing!' },
        { from: 'me', sender: 'Target Phone', time: '00:05 AM', text: 'Dean passed me over for promotion. Safe 4058 breached.' },
        { from: 'them', sender: 'Rogue Drone Pilot', time: '00:18 AM', text: 'Drone PHANTOM91VAULT airborne from Helipad 🛸' }
      ]
    : isCase2
    ? [
        { from: 'them', sender: 'Exam Client #09', time: '01:12 AM', text: 'Audit team inspects the grade DB Monday morning! Fix it!' },
        { from: 'me', sender: 'Target Phone', time: '01:15 AM', text: 'Relax. Pulling Breaker #4 at 01:52 AM.' },
        { from: 'me', sender: 'Target Phone', time: '01:16 AM', text: 'Triggering ransomware cover-up so logs get wiped.' },
        { from: 'them', sender: 'Exam Client #09', time: '01:18 AM', text: 'Sending $20,000 crypto once vault goes dark 💰' }
      ]
    : [
        { from: 'them', sender: 'R. (TechNova)', time: '20:45 PM', text: 'Did you get Ayesha’s SmartAttend USB from Lab 3?' },
        { from: 'me', sender: 'Target Phone', time: '21:50 PM', text: 'Got it! Just swiped out of Lab 3. Driving to North Gate now.' },
        { from: 'them', sender: 'R. (TechNova)', time: '21:59 PM', text: 'Meet at Campus Café patio at 22:10. Bringing $15,000 💼' },
        { from: 'me', sender: 'Target Phone', time: '22:02 PM', text: 'Copy. Ordering 2 caramel coffees now ☕' }
      ];

  const callLogs = isCase3
    ? [
        { name: 'Helipad Drone Relay', time: '00:18 AM', duration: '3m 05s', status: 'ENCRYPTED', danger: true },
        { name: 'Security Terminal #1', time: '00:04 AM', duration: '0m 42s', status: 'OVERRIDE', danger: true },
        { name: 'South Gate Guard', time: '23:30–02:30', duration: 'NO CHECK-IN', status: 'MISSING', danger: true }
      ]
    : isCase2
    ? [
        { name: 'Exam Client #09', time: '01:10 AM', duration: '2m 14s', status: 'OUTGOING', danger: true },
        { name: 'Substation Override', time: '01:51 AM', duration: '0m 18s', status: 'AUTO-PING', danger: true },
        { name: 'Home Wi-Fi Router', time: '23:00–04:30', duration: '0 KB DATA', status: 'OFFLINE', danger: false }
      ]
    : [
        { name: 'R. (TechNova Corp)', time: '21:38 PM', duration: '1m 42s', status: 'ENCRYPTED', danger: true },
        { name: 'Campus Café Barista', time: '22:05 PM', duration: '0m 35s', status: 'OUTGOING', danger: false },
        { name: 'Dr. Kamran Shah', time: '17:55 PM', duration: 'Missed', status: 'MISSED', danger: false }
      ];

  useEffect(() => {
    if (!isOpen) return;
    setAppTab('chats');
    setVisibleCount(1);
    const id = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev < 4) {
          sfx.playKeystroke();
          return prev + 1;
        }
        clearInterval(id);
        return prev;
      });
    }, 650);
    return () => clearInterval(id);
  }, [isOpen]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isCase3 ? "Intercepted Device: Tariq's Phone" : isCase2 ? "Intercepted Device: Zayn's Phone" : "Intercepted Device: Hamza's Phone"}
      icon={<Smartphone size={20} color="var(--cyan)" />}
      maxWidth="430px"
    >
      {/* Realistic Smartphone Shell */}
      <div style={{
        background: 'linear-gradient(180deg, #090d1e 0%, #050814 100%)',
        borderRadius: '26px',
        border: '3px solid #334155',
        overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(0,0,0,0.85), inset 0 0 20px rgba(34,211,238,0.12)'
      }}>
        {/* Phone Status Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0.5rem 1rem',
          background: '#020617',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          fontSize: '0.72rem',
          color: '#cbd5e1',
          fontFamily: 'monospace'
        }}>
          <span>{isCase2 ? '02:04 AM' : '22:14 PM'} • HACKED</span>
          <div style={{ width: '56px', height: '10px', borderRadius: '999px', background: '#1e293b' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#34d399' }}>
            <Wifi size={12} />
            <BatteryCharging size={14} />
          </div>
        </div>

        {/* Phone Screen Content */}
        <div style={{ padding: '0.85rem', minHeight: '320px', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {/* App Navigation Pills */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.4rem' }}>
            {[
              { id: 'chats', label: 'Chats', icon: <MessageCircle size={14} /> },
              { id: 'calls', label: 'Calls', icon: <PhoneCall size={14} /> },
              { id: 'photos', label: 'Photos', icon: <ImageIcon size={14} /> }
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => { sfx.playClick(); setAppTab(t.id); }}
                style={{
                  padding: '0.45rem',
                  borderRadius: '10px',
                  border: appTab === t.id ? '1px solid var(--cyan)' : '1px solid rgba(255,255,255,0.1)',
                  background: appTab === t.id ? 'rgba(34, 211, 238, 0.18)' : 'rgba(255,255,255,0.04)',
                  color: appTab === t.id ? '#fff' : 'var(--text-muted)',
                  fontSize: '0.76rem',
                  fontFamily: 'var(--font-tech)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.3rem'
                }}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </div>

          {/* APP 1: WHATSAPP-STYLE SECRET CHATS */}
          {appTab === 'chats' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', paddingTop: '0.35rem' }}>
              <AnimatePresence>
                {chatMessages.slice(0, visibleCount).map((m, idx) => {
                  const isMe = m.from === 'me';
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 12, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      style={{
                        alignSelf: isMe ? 'flex-end' : 'flex-start',
                        maxWidth: '84%',
                        padding: '0.55rem 0.75rem',
                        borderRadius: isMe ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
                        backgroundColor: isMe ? '#065f46' : '#1e293b',
                        border: isMe ? '1px solid #10b981' : '1px solid #334155',
                        color: '#f8fafc',
                        fontSize: '0.8rem',
                        lineHeight: 1.35
                      }}
                    >
                      <div style={{ fontSize: '0.65rem', color: isMe ? '#6ee7b7' : '#38bdf8', fontWeight: 700, marginBottom: '0.15rem' }}>
                        {m.sender}
                      </div>
                      <div>{m.text}</div>
                      <div style={{
                        fontSize: '0.62rem',
                        color: '#cbd5e1',
                        opacity: 0.75,
                        display: 'flex',
                        justifyContent: 'flex-end',
                        alignItems: 'center',
                        gap: '0.2rem',
                        marginTop: '0.2rem'
                      }}>
                        <span>{m.time}</span>
                        {isMe && <CheckCheck size={11} color="#38bdf8" />}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {visibleCount < chatMessages.length && (
                <div style={{ fontSize: '0.72rem', color: 'var(--emerald)', fontStyle: 'italic', paddingLeft: '0.4rem' }}>
                  Decrypting next message...
                </div>
              )}
            </div>
          )}

          {/* APP 2: CALL & DATA LOGS */}
          {appTab === 'calls' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', paddingTop: '0.35rem' }}>
              {callLogs.map((c, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  style={{
                    padding: '0.65rem 0.8rem',
                    borderRadius: '12px',
                    background: c.danger ? 'rgba(239, 68, 68, 0.14)' : 'rgba(255,255,255,0.04)',
                    border: c.danger ? '1px solid rgba(239, 68, 68, 0.45)' : '1px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#fff' }}>{c.name}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {c.time} • {c.duration}
                    </div>
                  </div>
                  <span style={{
                    fontSize: '0.68rem',
                    fontFamily: 'var(--font-tech)',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '999px',
                    background: c.danger ? '#ef4444' : '#334155',
                    color: '#fff',
                    fontWeight: 700
                  }}>
                    {c.status}
                  </span>
                </motion.div>
              ))}
            </div>
          )}

          {/* APP 3: RECOVERED HIDDEN SNAPSHOTS */}
          {appTab === 'photos' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', paddingTop: '0.35rem' }}>
              <div style={{
                background: '#0f172a',
                borderRadius: '12px',
                border: '1px solid var(--cyan)',
                padding: '0.5rem',
                textAlign: 'center'
              }}>
                <svg viewBox="0 0 120 90" style={{ width: '100%' }}>
                  <rect width="120" height="90" fill="#020617" rx="6" />
                  <rect x="25" y="30" width="55" height="28" rx="4" fill="#22d3ee" />
                  <rect x="80" y="36" width="16" height="16" fill="#cbd5e1" />
                  <text x="20" y="78" fill="#fde047" fontFamily="monospace" fontSize="9">
                    {isCase2 ? 'USB INJECTOR' : 'STOLEN USB'}
                  </text>
                </svg>
              </div>

              <div style={{
                background: '#0f172a',
                borderRadius: '12px',
                border: '1px solid var(--amber)',
                padding: '0.5rem',
                textAlign: 'center'
              }}>
                <svg viewBox="0 0 120 90" style={{ width: '100%' }}>
                  <rect width="120" height="90" fill="#1e1b18" rx="6" />
                  <rect x="30" y="15" width="60" height="50" fill="#fef3c7" rx="3" />
                  <text x="36" y="35" fill="#1c1917" fontFamily="monospace" fontSize="9" fontWeight="bold">
                    {isCase2 ? 'PORT: 8044' : 'DEMO: 24/09'}
                  </text>
                  <text x="36" y="52" fill="#dc2626" fontFamily="monospace" fontSize="8" fontWeight="bold">
                    {isCase2 ? 'BREAKER #4' : 'PET: FALCON'}
                  </text>
                  <text x="15" y="80" fill="#34d399" fontFamily="monospace" fontSize="9">SECRET NOTE</text>
                </svg>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
