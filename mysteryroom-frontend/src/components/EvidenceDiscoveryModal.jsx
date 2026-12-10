import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Modal } from './Modal';
import { Search, Sparkles, CheckCircle2, FileSearch, ArrowRight } from 'lucide-react';
import { sfx } from '../utils/soundEffects';

export const EvidenceDiscoveryModal = ({ isOpen, onClose, evidenceList = [], locationName = "" }) => {
  if (!isOpen || evidenceList.length === 0) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="CRIME SCENE FORENSIC DISCOVERY!"
      icon={<Sparkles size={20} color="var(--emerald)" />}
      maxWidth="680px"
    >
      <div style={{ textAlign: 'center', padding: '0.5rem 0' }}>
        {/* Animated Magnifier Icon + Floating XP Burst */}
        <div style={{ position: 'relative', width: '90px', margin: '0 auto 1rem auto' }}>
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            style={{
              width: '70px',
              height: '70px',
              borderRadius: '50%',
              backgroundColor: 'rgba(52, 211, 153, 0.15)',
              border: '2px solid var(--emerald)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--emerald)',
              margin: '0 auto',
              boxShadow: '0 0 25px var(--emerald-glow)'
            }}
          >
            <FileSearch size={36} />
          </motion.div>

          <motion.span
            initial={{ y: 10, opacity: 0, scale: 0.7 }}
            animate={{ y: -8, opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            style={{
              position: 'absolute',
              top: '-6px',
              right: '-18px',
              background: 'linear-gradient(135deg, #FBBF24, #F59E0B)',
              color: '#090D16',
              fontFamily: 'var(--font-heading)',
              fontWeight: 900,
              fontSize: '0.72rem',
              padding: '0.2rem 0.5rem',
              borderRadius: '999px',
              boxShadow: '0 4px 12px rgba(251, 191, 36, 0.5)'
            }}
          >
            +{evidenceList.length * 50} XP
          </motion.span>
        </div>

        <h3 style={{ fontSize: '1.45rem', color: '#FFFFFF', marginBottom: '0.35rem' }}>
          {evidenceList.length} New Piece{evidenceList.length > 1 ? 's' : ''} of Forensic Evidence Secured!
        </h3>

        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          Scene survey completed at <strong style={{ color: 'var(--cyan)' }}>{locationName}</strong>. The recovered items have been logged into your case dossier:
        </p>

        {/* Evidence List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
          {evidenceList.map((ev, index) => (
            <motion.div
              key={ev.id || index}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              style={{
                backgroundColor: 'rgba(15, 12, 41, 0.75)',
                border: '1px solid rgba(52, 211, 153, 0.35)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.25rem',
                textAlign: 'left',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <span className={`badge evidence-type-${ev.type}`}>
                    {ev.type}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--emerald)', fontFamily: 'var(--font-tech)' }}>
                    CONFIDENTIAL EXHIBIT
                  </span>
                </div>
                <h4 style={{ fontSize: '1.05rem', color: '#FFFFFF', margin: 0 }}>
                  {ev.title}
                </h4>
              </div>

              <div style={{
                color: 'var(--emerald)',
                backgroundColor: 'rgba(52, 211, 153, 0.15)',
                padding: '0.35rem 0.65rem',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontFamily: 'var(--font-tech)',
                fontWeight: 700
              }}>
                LOGGED
              </div>
            </motion.div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="btn btn-primary btn-lg"
          style={{ width: '100%' }}
        >
          Review in Case Dossier
          <ArrowRight size={18} />
        </button>
      </div>
    </Modal>
  );
};
