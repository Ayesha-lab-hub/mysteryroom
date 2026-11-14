import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { investigationsApi } from '../api/investigationsApi';
import { ProgressBar } from '../components/ProgressBar';
import { SuspectCard } from '../components/SuspectCard';
import { LocationCard } from '../components/LocationCard';
import { EvidenceCard } from '../components/EvidenceCard';
import { PuzzleCard } from '../components/PuzzleCard';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { EmptyState } from '../components/EmptyState';
import {
  MapPin,
  FileSearch,
  Users,
  KeyRound,
  ShieldAlert,
  ArrowLeft,
  Gavel,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import toast from 'react-hot-toast';

export const Dashboard = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('locations'); // 'locations' | 'evidence' | 'suspects' | 'puzzles'

  const fetchDashboard = async () => {
    try {
      const data = await investigationsApi.getDashboard(id);
      setDashboard(data);
    } catch (err) {
      toast.error('Failed to load investigation dashboard');
      navigate('/cases');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [id]);

  // Handle location investigation
  const handleInvestigateLocation = async (locationId) => {
    try {
      const result = await investigationsApi.investigateLocation(id, locationId);
      if (result.newlyDiscoveredEvidence && result.newlyDiscoveredEvidence.length > 0) {
        toast.success(`Search successful! Uncovered ${result.newlyDiscoveredEvidence.length} new evidence clue(s)!`, {
          icon: '🔎',
          duration: 4000
        });
      } else {
        toast(result.message || 'Area thoroughly searched. No additional clues found.', {
          icon: '📍'
        });
      }
      // Refresh dashboard state
      await fetchDashboard();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to investigate location';
      toast.error(msg);
    }
  };

  // Handle puzzle solving
  const handleSolvePuzzle = async (puzzleId, answer) => {
    const result = await investigationsApi.solvePuzzle(id, puzzleId, answer);
    if (result.correct) {
      // Refresh dashboard state immediately
      await fetchDashboard();
    }
    return result;
  };

  if (loading) {
    return (
      <div style={{ padding: '2.5rem 0' }}>
        <div className="container">
          <SkeletonLoader count={4} height="240px" />
        </div>
      </div>
    );
  }

  if (!dashboard) return null;

  const tabs = [
    { id: 'locations', label: 'Locations', count: dashboard.locations.length, icon: <MapPin size={18} /> },
    { id: 'evidence', label: 'Evidence', count: `${dashboard.discoveredEvidenceCount}/${dashboard.totalEvidenceCount}`, icon: <FileSearch size={18} /> },
    { id: 'suspects', label: 'Suspects', count: dashboard.suspects.length, icon: <Users size={18} /> },
    { id: 'puzzles', label: 'Ciphers & Puzzles', count: `${dashboard.solvedPuzzleCount}/${dashboard.totalPuzzleCount}`, icon: <KeyRound size={18} /> },
  ];

  return (
    <div style={{ padding: '2rem 0', minHeight: '85vh' }}>
      <div className="container">
        {/* Navigation Breadcrumb */}
        <div style={{ marginBottom: '1.25rem' }}>
          <Link
            to="/cases"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--text-light)',
              fontSize: '0.85rem',
              fontFamily: 'var(--font-tech)'
            }}
          >
            <ArrowLeft size={16} /> Back to Case Directory
          </Link>
        </div>

        {/* Top Case Intelligence Dossier Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card"
          style={{
            padding: '2rem',
            marginBottom: '2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            border: '1px solid var(--glass-border-hover)'
          }}
        >
          <div className="glass-card-glow" />

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '1.25rem'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <span style={{
                  fontFamily: 'var(--font-tech)',
                  fontSize: '0.85rem',
                  color: 'var(--cyan)',
                  letterSpacing: '0.1em',
                  fontWeight: 700
                }}>
                  {dashboard.caseNumber}
                </span>
                <span className={`badge badge-${dashboard.difficulty.toLowerCase()}`}>
                  {dashboard.difficulty}
                </span>
                {dashboard.status === 'COMPLETED' ? (
                  <span className="status-chip status-completed">CASE CLOSED</span>
                ) : (
                  <span className="status-chip status-in-progress">INVESTIGATION IN PROGRESS</span>
                )}
              </div>

              <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.35rem)', color: '#FFFFFF', marginBottom: '0.5rem' }}>
                {dashboard.title}
              </h1>

              <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', maxWidth: '800px', lineHeight: 1.6 }}>
                {dashboard.description}
              </p>
            </div>

            {/* Accusation CTA Button */}
            <div>
              {dashboard.status === 'COMPLETED' ? (
                <button
                  onClick={() => navigate(`/result/${dashboard.id}`)}
                  className="btn btn-secondary btn-lg"
                  style={{ borderColor: 'var(--emerald)', color: 'var(--emerald)' }}
                >
                  <CheckCircle2 size={18} />
                  View Final Verdict
                </button>
              ) : (
                <button
                  onClick={() => navigate(`/investigation/${dashboard.id}/accuse`)}
                  className="btn btn-primary btn-lg"
                  style={{
                    boxShadow: '0 4px 20px var(--secondary-glow)',
                    background: 'linear-gradient(135deg, var(--secondary), var(--primary))'
                  }}
                >
                  <Gavel size={20} />
                  Make Accusation
                </button>
              )}
            </div>
          </div>

          {/* Animated Progress Bar */}
          <div style={{ maxWidth: '650px', width: '100%' }}>
            <ProgressBar percentage={dashboard.progressPercentage} label="Investigation Completion" />
          </div>
        </motion.div>

        {/* Tab Navigation */}
        <div style={{
          display: 'flex',
          gap: '0.75rem',
          overflowX: 'auto',
          paddingBottom: '0.5rem',
          marginBottom: '2rem',
          borderBottom: '1px solid var(--glass-border)'
        }}>
          {tabs.map((tab) => {
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.85rem 1.4rem',
                  borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
                  border: 'none',
                  borderBottom: isTabActive ? '3px solid var(--primary)' : '3px solid transparent',
                  backgroundColor: isTabActive ? 'rgba(124, 92, 255, 0.15)' : 'transparent',
                  color: isTabActive ? '#FFFFFF' : 'var(--text-light)',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  outline: 'none',
                  whiteSpace: 'nowrap'
                }}
              >
                <span style={{ color: isTabActive ? 'var(--cyan)' : 'inherit' }}>
                  {tab.icon}
                </span>
                {tab.label}
                <span style={{
                  padding: '0.15rem 0.5rem',
                  borderRadius: '9999px',
                  backgroundColor: isTabActive ? 'var(--primary)' : 'rgba(255, 255, 255, 0.08)',
                  color: '#FFFFFF',
                  fontSize: '0.725rem',
                  fontFamily: 'var(--font-tech)'
                }}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Panels */}
        <AnimatePresence mode="wait">
          {/* TAB 1: LOCATIONS */}
          {activeTab === 'locations' && (
            <motion.div
              key="locations"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF' }}>Crime Scenes & Locations</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  Visit key scenes to discover physical evidence, CCTV logs, receipts, and clues.
                </p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: '1.5rem'
              }}>
                {dashboard.locations.map((loc) => (
                  <LocationCard
                    key={loc.id}
                    location={loc}
                    onInvestigate={handleInvestigateLocation}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 2: EVIDENCE */}
          {activeTab === 'evidence' && (
            <motion.div
              key="evidence"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF' }}>Collected Evidence Dossier</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    Forensic documentation uncovered during the investigation. Click any card to inspect full details.
                  </p>
                </div>
                <div style={{
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-tech)',
                  color: 'var(--cyan)',
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(34, 211, 238, 0.1)',
                  border: '1px solid rgba(34, 211, 238, 0.25)'
                }}>
                  {dashboard.discoveredEvidenceCount} of {dashboard.totalEvidenceCount} Clues Recovered
                </div>
              </div>

              {dashboard.discoveredEvidence.length === 0 ? (
                <EmptyState
                  icon={<FileSearch size={44} color="var(--primary)" />}
                  title="No Evidence Uncovered Yet"
                  description="You haven't found any forensic evidence. Switch to the Locations tab and investigate a crime scene!"
                  action={
                    <button
                      onClick={() => setActiveTab('locations')}
                      className="btn btn-accent btn-sm"
                    >
                      <MapPin size={16} />
                      Go to Locations
                    </button>
                  }
                />
              ) : (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                  gap: '1.5rem'
                }}>
                  {dashboard.discoveredEvidence.map((ev) => (
                    <EvidenceCard
                      key={ev.id}
                      evidence={ev}
                    />
                  ))}

                  {/* Show placeholders for remaining locked evidence */}
                  {Array.from({ length: Math.max(0, dashboard.totalEvidenceCount - dashboard.discoveredEvidenceCount) }).map((_, idx) => (
                    <EvidenceCard
                      key={`locked-${idx}`}
                      isLocked={true}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 3: SUSPECTS */}
          {activeTab === 'suspects' && (
            <motion.div
              key="suspects"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF' }}>Persons of Interest</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  Cross-examine suspect statements and alibis against the evidence you have collected.
                </p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                gap: '1.5rem'
              }}>
                {dashboard.suspects.map((suspect) => (
                  <SuspectCard
                    key={suspect.id}
                    suspect={suspect}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 4: PUZZLES */}
          {activeTab === 'puzzles' && (
            <motion.div
              key="puzzles"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF' }}>Ciphers & Decryption Puzzles</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  Solve passwords and code locks to decrypt locked evidence files and reveal critical case clues.
                </p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                gap: '1.5rem'
              }}>
                {dashboard.puzzles.map((puzzle) => (
                  <PuzzleCard
                    key={puzzle.id}
                    puzzle={puzzle}
                    onSolve={handleSolvePuzzle}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
