import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { investigationsApi } from '../api/investigationsApi';
import { SuspectCard } from '../components/SuspectCard';
import { EvidenceCard } from '../components/EvidenceCard';
import { Modal } from '../components/Modal';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { EmptyState } from '../components/EmptyState';
import {
  Gavel,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  User,
  HelpCircle,
  FileSearch,
  ShieldAlert
} from 'lucide-react';
import toast from 'react-hot-toast';

export const Accusation = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  // Wizard State
  const [step, setStep] = useState(1);
  const [selectedSuspectId, setSelectedSuspectId] = useState(null);
  const [selectedMotive, setSelectedMotive] = useState('');
  const [selectedEvidenceIds, setSelectedEvidenceIds] = useState([]);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const MOTIVE_OPTIONS = [
    'Money / selling to a rival',
    'Revenge',
    'Jealousy',
    'Accident',
    'Cover-up'
  ];

  useEffect(() => {
    const fetchCase = async () => {
      try {
        const data = await investigationsApi.getDashboard(id);
        if (data.status === 'COMPLETED') {
          toast('This investigation is already concluded.', { icon: '🔒' });
          navigate(`/result/${id}`);
          return;
        }
        setDashboard(data);
      } catch (err) {
        toast.error('Failed to load investigation details');
        navigate('/cases');
      } finally {
        setLoading(false);
      }
    };
    fetchCase();
  }, [id, navigate]);

  const handleToggleEvidence = (evId) => {
    if (selectedEvidenceIds.includes(evId)) {
      setSelectedEvidenceIds(selectedEvidenceIds.filter(e => e !== evId));
    } else {
      setSelectedEvidenceIds([...selectedEvidenceIds, evId]);
    }
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!selectedSuspectId) {
        toast.error('Please identify a prime suspect before proceeding');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!selectedMotive) {
        toast.error('Please determine the suspect\'s criminal motive');
        return;
      }
      setStep(3);
    } else if (step === 3) {
      if (selectedEvidenceIds.length === 0) {
        toast.error('Please attach at least one piece of supporting evidence');
        return;
      }
      setStep(4);
    }
  };

  const handleFinalSubmit = async () => {
    setSubmitting(true);
    try {
      await investigationsApi.submitAccusation(id, {
        suspectId: selectedSuspectId,
        motive: selectedMotive,
        evidenceIds: selectedEvidenceIds
      });
      toast.success('Official indictment filed! Analyzing forensic evidence...');
      navigate(`/result/${id}`);
    } catch (err) {
      const msg = err.response?.data?.message || 'Accusation filing failed';
      toast.error(msg);
      setConfirmModalOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '2.5rem 0' }}>
        <div className="container">
          <SkeletonLoader count={3} height="280px" />
        </div>
      </div>
    );
  }

  if (!dashboard) return null;

  const accusedSuspect = dashboard.suspects.find(s => s.id === selectedSuspectId);
  const attachedEvidence = dashboard.discoveredEvidence.filter(e => selectedEvidenceIds.includes(e.id));

  return (
    <div style={{ padding: '2rem 0', minHeight: '85vh' }}>
      <div className="container" style={{ maxWidth: '980px' }}>
        {/* Back Link */}
        <div style={{ marginBottom: '1.25rem' }}>
          <Link
            to={`/dashboard/${id}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--text-light)',
              fontSize: '0.85rem',
              fontFamily: 'var(--font-tech)'
            }}
          >
            <ArrowLeft size={16} /> Return to Investigation Board
          </Link>
        </div>

        {/* Wizard Header */}
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <div className="glass-card-glow" />

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '1.5rem'
          }}>
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                color: 'var(--secondary)',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-tech)',
                textTransform: 'uppercase',
                marginBottom: '0.35rem'
              }}>
                <Gavel size={15} /> Final Case Indictment
              </div>
              <h2 style={{ fontSize: '1.75rem', color: '#FFFFFF' }}>
                Accusation Chamber: {dashboard.caseNumber}
              </h2>
            </div>

            <div style={{
              fontSize: '0.85rem',
              fontFamily: 'var(--font-tech)',
              color: 'var(--cyan)',
              padding: '0.4rem 1rem',
              borderRadius: '9999px',
              backgroundColor: 'rgba(34, 211, 238, 0.1)',
              border: '1px solid rgba(34, 211, 238, 0.3)'
            }}>
              STEP {step} OF 4
            </div>
          </div>

          {/* Stepper Indicator */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0.5rem',
            position: 'relative'
          }}>
            {[
              { num: 1, label: 'Prime Suspect' },
              { num: 2, label: 'Criminal Motive' },
              { num: 3, label: 'Evidence Dossier' },
              { num: 4, label: 'Confirm & Seal' }
            ].map((s) => (
              <div
                key={s.num}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                  opacity: step >= s.num ? 1 : 0.4
                }}
              >
                <div style={{
                  height: '6px',
                  borderRadius: '9999px',
                  backgroundColor: step >= s.num ? 'var(--secondary)' : 'rgba(255, 255, 255, 0.1)',
                  boxShadow: step >= s.num ? '0 0 10px var(--secondary-glow)' : 'none',
                  transition: 'all 0.3s ease'
                }} />
                <span style={{
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-tech)',
                  color: step === s.num ? '#FFFFFF' : 'var(--text-muted)'
                }}>
                  {s.num}. {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Wizard Steps */}
        <AnimatePresence mode="wait">
          {/* STEP 1: CHOOSE SUSPECT */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div style={{ marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '0.35rem' }}>
                  Select the Prime Culprit
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                  Click on the person of interest you are formally indicting for the theft.
                </p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
              }}>
                {dashboard.suspects.map((suspect) => (
                  <SuspectCard
                    key={suspect.id}
                    suspect={suspect}
                    isSelectable={true}
                    isSelected={selectedSuspectId === suspect.id}
                    onSelect={(sId) => setSelectedSuspectId(sId)}
                  />
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  onClick={handleNextStep}
                  disabled={!selectedSuspectId}
                  className="btn btn-primary btn-lg"
                >
                  Confirm Suspect & Proceed
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: SELECT MOTIVE */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="glass-card"
              style={{ padding: '2.5rem' }}
            >
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.35rem', color: '#FFFFFF', marginBottom: '0.5rem' }}>
                  Identify the Criminal Motive
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Why did <strong style={{ color: 'var(--cyan)' }}>{accusedSuspect?.name}</strong> commit this crime?
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
                {MOTIVE_OPTIONS.map((motive) => {
                  const isChecked = selectedMotive === motive;
                  return (
                    <div
                      key={motive}
                      onClick={() => setSelectedMotive(motive)}
                      style={{
                        padding: '1.25rem 1.5rem',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: isChecked ? 'rgba(124, 92, 255, 0.15)' : 'rgba(15, 12, 41, 0.6)',
                        border: isChecked ? '2px solid var(--primary)' : '1px solid var(--glass-border)',
                        boxShadow: isChecked ? '0 0 20px var(--primary-glow)' : 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <span style={{
                        fontSize: '1rem',
                        fontWeight: isChecked ? 700 : 500,
                        color: isChecked ? '#FFFFFF' : 'var(--text-light)'
                      }}>
                        {motive}
                      </span>
                      <div style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        border: `2px solid ${isChecked ? 'var(--primary)' : 'rgba(255, 255, 255, 0.3)'}`,
                        backgroundColor: isChecked ? 'var(--primary)' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {isChecked && <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#FFFFFF' }} />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn btn-secondary"
                >
                  <ArrowLeft size={16} /> Back to Suspects
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={!selectedMotive}
                  className="btn btn-primary btn-lg"
                >
                  Next: Attach Evidence
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: SELECT SUPPORTING EVIDENCE */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div style={{
                marginBottom: '1.5rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                flexWrap: 'wrap',
                gap: '0.75rem'
              }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '0.35rem' }}>
                    Select Corroborating Evidence
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    Select the key pieces of evidence from your collection that prove guilt. Incorrect evidence deducts points.
                  </p>
                </div>
                <div style={{
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-tech)',
                  color: 'var(--secondary)',
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(255, 92, 168, 0.1)',
                  border: '1px solid rgba(255, 92, 168, 0.3)'
                }}>
                  {selectedEvidenceIds.length} Clue(s) Selected
                </div>
              </div>

              {dashboard.discoveredEvidence.length === 0 ? (
                <EmptyState
                  title="No Discovered Evidence Available"
                  description="You have not collected any evidence yet. Return to the dashboard and investigate locations or crack puzzles!"
                />
              ) : (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                  gap: '1.5rem',
                  marginBottom: '2rem'
                }}>
                  {dashboard.discoveredEvidence.map((ev) => (
                    <EvidenceCard
                      key={ev.id}
                      evidence={ev}
                      isSelectable={true}
                      isSelected={selectedEvidenceIds.includes(ev.id)}
                      onSelect={handleToggleEvidence}
                    />
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn btn-secondary"
                >
                  <ArrowLeft size={16} /> Back to Motive
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={selectedEvidenceIds.length === 0}
                  className="btn btn-primary btn-lg"
                >
                  Review Indictment
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: REVIEW & CONFIRM */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="glass-card"
              style={{ padding: '2.5rem' }}
            >
              <div style={{ marginBottom: '1.75rem' }}>
                <h3 style={{ fontSize: '1.35rem', color: '#FFFFFF', marginBottom: '0.5rem' }}>
                  Review Formal Indictment
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Please carefully verify your conclusions before submitting. Once filed, the investigation is permanently closed and scored.
                </p>
              </div>

              {/* Summary Dossier Box */}
              <div style={{
                backgroundColor: 'rgba(15, 12, 41, 0.6)',
                borderRadius: 'var(--radius-md)',
                padding: '1.5rem',
                border: '1px solid var(--glass-border)',
                marginBottom: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem'
              }}>
                <div>
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-tech)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Accused Culprit
                  </div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#FFFFFF' }}>
                    {accusedSuspect?.name} ({accusedSuspect?.occupation})
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-tech)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Determined Motive
                  </div>
                  <div style={{ fontSize: '1.05rem', color: 'var(--amber)', fontWeight: 600 }}>
                    {selectedMotive}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-tech)', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Supporting Forensic Clues ({attachedEvidence.length})
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {attachedEvidence.map((ev) => (
                      <span
                        key={ev.id}
                        className={`badge evidence-type-${ev.type}`}
                        style={{ padding: '0.35rem 0.75rem' }}
                      >
                        {ev.title}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Warning Notice */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(251, 113, 133, 0.1)',
                border: '1px solid rgba(251, 113, 133, 0.3)',
                color: 'var(--coral)',
                fontSize: '0.85rem',
                marginBottom: '2.5rem'
              }}>
                <AlertTriangle size={20} flexShrink={0} />
                <span>
                  <strong>Irreversible Action:</strong> Submitting will lock your case file, run the CSI scoring algorithm, and reveal the official crime solution.
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="btn btn-secondary"
                >
                  <ArrowLeft size={16} /> Edit Evidence
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmModalOpen(true)}
                  className="btn btn-primary btn-lg"
                  style={{ background: 'linear-gradient(135deg, var(--secondary), var(--coral))' }}
                >
                  <Gavel size={18} />
                  Submit Final Accusation
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Confirmation Modal */}
        <Modal
          isOpen={confirmModalOpen}
          onClose={() => setConfirmModalOpen(false)}
          title="Confirm Case Accusation"
          icon={<ShieldAlert size={20} color="var(--coral)" />}
        >
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'rgba(251, 113, 133, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--coral)',
              margin: '0 auto 1.25rem auto'
            }}>
              <Gavel size={32} />
            </div>

            <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '0.5rem' }}>
              Finalize Accusation Against {accusedSuspect?.name}?
            </h3>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.75rem', lineHeight: 1.6 }}>
              You are indicting <strong>{accusedSuspect?.name}</strong> with motive <em>"{selectedMotive}"</em> backed by <strong>{selectedEvidenceIds.length}</strong> piece(s) of forensic evidence.
            </p>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
              <button
                type="button"
                onClick={() => setConfirmModalOpen(false)}
                disabled={submitting}
                className="btn btn-secondary"
              >
                Return to Review
              </button>
              <button
                type="button"
                onClick={handleFinalSubmit}
                disabled={submitting}
                className="btn btn-danger"
              >
                {submitting ? 'Calculating Score...' : 'Confirm & Close Case'}
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};
