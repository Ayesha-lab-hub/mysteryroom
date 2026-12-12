import React, { useEffect, useState, useCallback } from 'react';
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
import { Live3DGameStage } from '../components/Live3DGameStage';
import { RadioChatter } from '../components/RadioChatter';
import { EvidenceDiscoveryModal } from '../components/EvidenceDiscoveryModal';
import { InteractiveSceneExplorer } from '../components/InteractiveSceneExplorer';
import { BreakthroughSlash } from '../components/BreakthroughSlash';
import { MindPalaceBoard } from '../components/MindPalaceBoard';
import { CaseIntroCutscene } from '../components/CaseIntroCutscene';
import { CctvReplayModal } from '../components/CctvReplayModal';
import { SuspectPhoneModal } from '../components/SuspectPhoneModal';
import { CampusRadarMap } from '../components/CampusRadarMap';
import { AlibiTimelineVisualizer } from '../components/AlibiTimelineVisualizer';
import { sfx } from '../utils/soundEffects';
import {
  MapPin,
  FileSearch,
  Users,
  KeyRound,
  ArrowLeft,
  Gavel,
  CheckCircle2,
  Brain,
  Clock,
  Flame,
  Film,
  Trophy,
  Video,
  Zap,
  Gamepad2,
  Smartphone
} from 'lucide-react';
import toast from 'react-hot-toast';

export const Dashboard = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('locations'); // 'locations' | 'evidence' | 'suspects' | 'puzzles'
  const [discoveryModal, setDiscoveryModal] = useState({ isOpen: false, evidence: [], locationName: '' });
  const [selectedLocationForExplorer, setSelectedLocationForExplorer] = useState(null);
  const [mindPalaceOpen, setMindPalaceOpen] = useState(false);
  const [introOpen, setIntroOpen] = useState(false);
  const [cctvOpen, setCctvOpen] = useState(false);
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [showFullBrief, setShowFullBrief] = useState(false);
  const [streak, setStreak] = useState(1);
  const [secondsLeft, setSecondsLeft] = useState(() => {
    try {
      const saved = localStorage.getItem(`mr_timer_${id}`);
      return saved ? Math.max(0, parseInt(saved, 10)) : 900; // 15:00 countdown
    } catch {
      return 900;
    }
  });
  const [breakthroughData, setBreakthroughData] = useState({
    isOpen: false,
    title: '',
    subtitle: '',
    badge: ''
  });

  const fetchDashboard = async () => {
    try {
      const data = await investigationsApi.getDashboard(id);
      setDashboard(data);
      const introKey = `mr_intro_seen_${id}`;
      if (data.status !== 'COMPLETED' && !sessionStorage.getItem(introKey)) {
        setIntroOpen(true);
        sessionStorage.setItem(introKey, '1');
      }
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

  // Live Mission Countdown Clock
  useEffect(() => {
    if (!dashboard || dashboard.status === 'COMPLETED') return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        const next = prev > 0 ? prev - 1 : 0;
        try {
          localStorage.setItem(`mr_timer_${id}`, String(next));
        } catch {}
        return next;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [dashboard?.status, id]);

  const formatTimer = (totalSec) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const projectedRank = secondsLeft > 600 ? 'S-RANK' : secondsLeft > 300 ? 'A-RANK' : 'B-RANK';
  const timerUrgent = secondsLeft <= 120;
  const timerWarn = secondsLeft > 120 && secondsLeft <= 300;

  // Handle location investigation
  const handleInvestigateLocation = async (locationId) => {
    try {
      const result = await investigationsApi.investigateLocation(id, locationId);
      if (result.newlyDiscoveredEvidence && result.newlyDiscoveredEvidence.length > 0) {
        sfx.playEvidenceFound();
        setStreak((s) => Math.min(s + 1, 5));
        setBreakthroughData({
          isOpen: true,
          title: 'CRITICAL CLUE UNCOVERED!',
          subtitle: `Discovered ${result.newlyDiscoveredEvidence.length} new evidence item(s) from ${result.locationName}`,
          badge: 'FORENSIC BREAKTHROUGH'
        });
        setDiscoveryModal({
          isOpen: true,
          evidence: result.newlyDiscoveredEvidence,
          locationName: result.locationName
        });
      } else if (!selectedLocationForExplorer) {
        toast(result.message || 'Area thoroughly searched. No additional clues found.', {
          icon: '📍'
        });
      }
      // Refresh dashboard state
      await fetchDashboard();
      return result;
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to investigate location';
      if (!selectedLocationForExplorer) {
        toast.error(msg);
      }
    }
  };

  // Handle puzzle solving
  const handleSolvePuzzle = async (puzzleId, answer) => {
    const result = await investigationsApi.solvePuzzle(id, puzzleId, answer);
    if (result.correct) {
      setStreak((s) => Math.min(s + 1, 5));
      setBreakthroughData({
        isOpen: true,
        title: 'CIPHER CRACKED!',
        subtitle: result.message || 'Key forensic intelligence decrypted!',
        badge: 'DECIPHER SUCCESS'
      });
      // Refresh dashboard state immediately
      await fetchDashboard();
    } else {
      setStreak(1);
    }
    return result;
  };

  const handleBreakthroughComplete = useCallback(() => {
    setBreakthroughData((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleTabChange = (tabId) => {
    sfx.playClick();
    setActiveTab(tabId);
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
    { id: 'locations', label: 'Crime Scenes', count: dashboard.locations.length, icon: <MapPin size={18} /> },
    { id: 'evidence', label: 'Evidence Dossier', count: `${dashboard.discoveredEvidenceCount}/${dashboard.totalEvidenceCount}`, icon: <FileSearch size={18} /> },
    { id: 'suspects', label: 'Suspects & Interrogation', count: dashboard.suspects.length, icon: <Users size={18} /> },
    { id: 'puzzles', label: 'Ciphers & Decryption', count: `${dashboard.solvedPuzzleCount}/${dashboard.totalPuzzleCount}`, icon: <KeyRound size={18} /> },
  ];

  return (
    <div style={{ padding: '1.75rem 0 5rem 0', minHeight: '85vh', position: 'relative' }}>
      <div className="container">
        {/* Navigation Breadcrumb + Live Mission Telemetry HUD */}
        <div style={{
          marginBottom: '1.25rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem'
        }}>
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

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            {/* Live Escape Timer */}
            {dashboard.status !== 'COMPLETED' && (
              <div className={timerUrgent ? 'animate-shake' : ''} style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.82rem',
                fontFamily: 'var(--font-tech)',
                fontWeight: 700,
                padding: '0.28rem 0.7rem',
                borderRadius: 'var(--radius-sm)',
                border: timerUrgent
                  ? '1px solid var(--rose)'
                  : timerWarn
                  ? '1px solid var(--amber)'
                  : '1px solid rgba(34, 211, 238, 0.35)',
                background: timerUrgent
                  ? 'rgba(239, 68, 68, 0.2)'
                  : timerWarn
                  ? 'rgba(251, 191, 36, 0.14)'
                  : 'rgba(15, 12, 41, 0.75)',
                color: timerUrgent ? '#FCA5A5' : timerWarn ? 'var(--amber)' : 'var(--cyan)'
              }}>
                <Clock size={14} />
                <span>SUSPECT ESCAPE: {formatTimer(secondsLeft)}</span>
              </div>
            )}

            {/* Rank Pill */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.76rem',
              fontFamily: 'var(--font-tech)',
              fontWeight: 700,
              padding: '0.28rem 0.65rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(251, 191, 36, 0.4)',
              background: 'rgba(251, 191, 36, 0.1)',
              color: 'var(--amber)'
            }}>
              <Trophy size={13} />
              <span>{projectedRank}</span>
            </div>

            {/* Streak Multiplier */}
            {streak > 1 && (
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
                fontSize: '0.76rem',
                fontFamily: 'var(--font-tech)',
                fontWeight: 800,
                padding: '0.28rem 0.65rem',
                borderRadius: 'var(--radius-sm)',
                background: 'linear-gradient(135deg, rgba(255, 92, 168, 0.25), rgba(251, 191, 36, 0.25))',
                border: '1px solid var(--secondary)',
                color: '#FDE047'
              }}>
                <Flame size={13} />
                <span>x{streak} STREAK</span>
              </div>
            )}

            {/* Replay Cutscene Briefing Button */}
            <button
              type="button"
              onClick={() => {
                sfx.playClick();
                setIntroOpen(true);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.75rem',
                fontFamily: 'var(--font-tech)',
                color: 'var(--text-light)',
                padding: '0.28rem 0.65rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--glass-border)',
                background: 'rgba(255, 255, 255, 0.05)',
                cursor: 'pointer'
              }}
            >
              <Film size={13} color="var(--cyan)" />
              Replay Briefing
            </button>
          </div>
        </div>

        {/* Live 3D Picturized Animated Case Stage */}
        <Live3DGameStage
          variant="banner"
          title={dashboard.title}
          caseNumber={dashboard.caseNumber}
        />

        {/* Top Case Intelligence Dossier Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card"
          style={{
            padding: '1.65rem',
            marginBottom: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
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
            <div style={{ flexGrow: 1, maxWidth: '820px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.6rem', flexWrap: 'wrap' }}>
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

              {/* Scannable Forensic Tags instead of dense essay */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.55rem' }}>
                <span className="badge" style={{ background: 'rgba(34, 211, 238, 0.12)', color: 'var(--cyan)', border: '1px solid rgba(34, 211, 238, 0.3)' }}>
                  📍 {dashboard.locations.length} Interactive Scenes
                </span>
                <span className="badge" style={{ background: 'rgba(255, 92, 168, 0.12)', color: 'var(--secondary)', border: '1px solid rgba(255, 92, 168, 0.3)' }}>
                  🔍 {dashboard.discoveredEvidenceCount}/{dashboard.totalEvidenceCount} Clues
                </span>
                <span className="badge" style={{ background: 'rgba(52, 211, 153, 0.12)', color: 'var(--emerald)', border: '1px solid rgba(52, 211, 153, 0.3)' }}>
                  🎮 {dashboard.solvedPuzzleCount}/{dashboard.totalPuzzleCount} Mini-Games
                </span>
                <button
                  type="button"
                  onClick={() => setShowFullBrief(!showFullBrief)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-muted)',
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-tech)',
                    cursor: 'pointer',
                    textDecoration: 'underline'
                  }}
                >
                  {showFullBrief ? 'Hide Briefing Note' : 'Read Briefing Note'}
                </button>
              </div>

              {showFullBrief && (
                <p style={{ color: 'var(--text-light)', fontSize: '0.88rem', lineHeight: 1.55, marginTop: '0.4rem' }}>
                  {dashboard.description}
                </p>
              )}
            </div>

            {/* Header Action Buttons */}
            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', alignItems: 'center' }}>
              {/* Hacked Smartphone Snooping App */}
              <button
                type="button"
                onClick={() => {
                  sfx.playClick();
                  setPhoneOpen(true);
                }}
                className="btn btn-secondary btn-lg"
                style={{
                  borderColor: 'rgba(52, 211, 153, 0.5)',
                  backgroundColor: 'rgba(16, 185, 129, 0.14)',
                  color: '#6EE7B7',
                  gap: '0.45rem'
                }}
              >
                <Smartphone size={18} color="#34D399" />
                <span>Suspect Phone</span>
              </button>

              {/* Watch Interactive CCTV Video Button */}
              <button
                type="button"
                onClick={() => {
                  sfx.playClick();
                  setCctvOpen(true);
                }}
                className="btn btn-secondary btn-lg"
                style={{
                  borderColor: 'rgba(34, 211, 238, 0.5)',
                  backgroundColor: 'rgba(34, 211, 238, 0.14)',
                  color: 'var(--cyan)',
                  gap: '0.45rem'
                }}
              >
                <Video size={18} color="#22D3EE" />
                <span>Watch CCTV</span>
              </button>

              {/* Detective Mind Palace Button */}
              <button
                type="button"
                onClick={() => {
                  sfx.playClick();
                  setMindPalaceOpen(true);
                }}
                className="btn btn-secondary btn-lg"
                style={{
                  borderColor: 'rgba(168, 85, 247, 0.5)',
                  backgroundColor: 'rgba(168, 85, 247, 0.15)',
                  color: '#E9D5FF',
                  gap: '0.5rem',
                  boxShadow: '0 0 20px rgba(168, 85, 247, 0.25)'
                }}
              >
                <Brain size={19} color="#C084FC" />
                <span>Mind Palace</span>
              </button>

              {/* Accusation CTA Button */}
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
                    background: 'linear-gradient(135deg, var(--secondary), var(--primary))',
                    gap: '0.65rem'
                  }}
                >
                  <Gavel size={20} />
                  Enter Accusation Chamber
                </button>
              )}
            </div>
          </div>

          {/* Animated Progress Bar */}
          <div style={{ maxWidth: '650px', width: '100%' }}>
            <ProgressBar percentage={dashboard.progressPercentage} label="Forensic Investigation Completion" />
          </div>

          {/* Easy 3-Step Guided Mission Quick-Play Bar */}
          {dashboard.status !== 'COMPLETED' && (() => {
            const nextUnvisited = dashboard.locations.find((l) => !l.visited);
            const hasUnvisited = Boolean(nextUnvisited);
            const allPuzzlesDone = dashboard.solvedPuzzleCount >= dashboard.totalPuzzleCount;
            return (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '0.75rem',
                paddingTop: '0.75rem',
                borderTop: '1px solid rgba(255,255,255,0.08)'
              }}>
                <button
                  type="button"
                  onClick={() => {
                    if (nextUnvisited) {
                      sfx.playScan();
                      handleInvestigateLocation(nextUnvisited.id);
                    } else {
                      handleTabChange('locations');
                    }
                  }}
                  style={{
                    padding: '0.7rem 0.9rem',
                    borderRadius: 'var(--radius-md)',
                    background: hasUnvisited ? 'rgba(34, 211, 238, 0.14)' : 'rgba(52, 211, 153, 0.1)',
                    border: hasUnvisited ? '1px solid rgba(34, 211, 238, 0.45)' : '1px solid rgba(52, 211, 153, 0.35)',
                    color: '#FFFFFF',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    textAlign: 'left'
                  }}
                >
                  <Zap size={18} color={hasUnvisited ? '#22D3EE' : '#34D399'} />
                  <div>
                    <div style={{ fontSize: '0.7rem', color: hasUnvisited ? 'var(--cyan)' : 'var(--emerald)', fontFamily: 'var(--font-tech)', fontWeight: 700 }}>
                      STEP 1 • {hasUnvisited ? 'SCAN NEXT SCENE' : 'ALL SCENES SCANNED ✓'}
                    </div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                      {hasUnvisited ? `Quick-Scan: ${nextUnvisited.name}` : 'Open 3D Crime Scenes'}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleTabChange('puzzles')}
                  style={{
                    padding: '0.7rem 0.9rem',
                    borderRadius: 'var(--radius-md)',
                    background: !allPuzzlesDone ? 'rgba(124, 92, 255, 0.16)' : 'rgba(52, 211, 153, 0.1)',
                    border: !allPuzzlesDone ? '1px solid rgba(124, 92, 255, 0.45)' : '1px solid rgba(52, 211, 153, 0.35)',
                    color: '#FFFFFF',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    textAlign: 'left'
                  }}
                >
                  <Gamepad2 size={18} color={!allPuzzlesDone ? '#A78BFA' : '#34D399'} />
                  <div>
                    <div style={{ fontSize: '0.7rem', color: !allPuzzlesDone ? '#C4B5FD' : 'var(--emerald)', fontFamily: 'var(--font-tech)', fontWeight: 700 }}>
                      STEP 2 • MINI-GAMES ({dashboard.solvedPuzzleCount}/{dashboard.totalPuzzleCount})
                    </div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                      {!allPuzzlesDone ? 'Play Keypad / Terminal Games' : 'All Ciphers Cracked ✓'}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleTabChange('suspects')}
                  style={{
                    padding: '0.7rem 0.9rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255, 92, 168, 0.14)',
                    border: '1px solid rgba(255, 92, 168, 0.45)',
                    color: '#FFFFFF',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    textAlign: 'left'
                  }}
                >
                  <Users size={18} color="#FF5CA8" />
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--secondary)', fontFamily: 'var(--font-tech)', fontWeight: 700 }}>
                      STEP 3 • CATCH THE LIAR
                    </div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                      Interrogate &amp; Accuse Culprit
                    </div>
                  </div>
                </button>
              </div>
            );
          })()}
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
                onClick={() => handleTabChange(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.85rem 1.4rem',
                  borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
                  border: 'none',
                  borderBottom: isTabActive ? '3px solid var(--primary)' : '3px solid transparent',
                  backgroundColor: isTabActive ? 'rgba(124, 92, 255, 0.2)' : 'transparent',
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

              {/* Interactive Among Us-style Campus Radar Blueprint Map */}
              <CampusRadarMap
                locations={dashboard.locations}
                caseNumber={dashboard.caseNumber}
                onSelectLocation={(loc) => setSelectedLocationForExplorer(loc)}
              />

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
                gap: '1.25rem'
              }}>
                {dashboard.locations.map((loc) => (
                  <LocationCard
                    key={loc.id}
                    location={loc}
                    onInvestigate={handleInvestigateLocation}
                    onOpenExplorer={(l) => setSelectedLocationForExplorer(l)}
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
                  description="You haven't found any forensic evidence. Switch to the Crime Scenes tab and investigate a location!"
                  action={
                    <button
                      onClick={() => handleTabChange('locations')}
                      className="btn btn-accent btn-sm"
                    >
                      <MapPin size={16} />
                      Go to Crime Scenes
                    </button>
                  }
                />
              ) : (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
                  gap: '1.25rem'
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
                  Cross-examine suspect statements and alibis against the evidence you have collected. Click "Interrogate" for interactive questioning.
                </p>
              </div>

              {/* Animated Alibi Collision Video Bar */}
              <AlibiTimelineVisualizer caseNumber={dashboard.caseNumber} />

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
                gap: '1.25rem'
              }}>
                {dashboard.suspects.map((suspect) => (
                  <SuspectCard
                    key={suspect.id}
                    suspect={suspect}
                    onAccuseFast={(sId) => navigate(`/investigation/${dashboard.id}/accuse`)}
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
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
                gap: '1.25rem'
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

      {/* Dramatic Evidence Discovery Pop-up Modal */}
      <EvidenceDiscoveryModal
        isOpen={discoveryModal.isOpen}
        onClose={() => setDiscoveryModal({ isOpen: false, evidence: [], locationName: '' })}
        evidenceList={discoveryModal.evidence}
        locationName={discoveryModal.locationName}
      />

      {/* Interactive Point-and-Click Crime Scene Explorer */}
      <InteractiveSceneExplorer
        location={selectedLocationForExplorer}
        isOpen={Boolean(selectedLocationForExplorer)}
        onClose={() => setSelectedLocationForExplorer(null)}
        onInvestigate={handleInvestigateLocation}
        discoveredEvidence={dashboard.discoveredEvidence}
        solvedPuzzles={dashboard.puzzles ? dashboard.puzzles.filter(p => p.solved || p.isSolved) : []}
      />

      {/* Detective Mind Palace Deduction Web Modal */}
      <MindPalaceBoard
        isOpen={mindPalaceOpen}
        onClose={() => setMindPalaceOpen(false)}
        caseNumber={dashboard.caseNumber}
        discoveredEvidence={dashboard.discoveredEvidence}
      />

      {/* Dramatic Anime / Cyberpunk Breakthrough Screen Slash */}
      <BreakthroughSlash
        isOpen={breakthroughData.isOpen}
        title={breakthroughData.title}
        subtitle={breakthroughData.subtitle}
        badge={breakthroughData.badge}
        onComplete={handleBreakthroughComplete}
      />

      {/* Noir Animated Crime Replay Movie Cutscene */}
      <CaseIntroCutscene
        isOpen={introOpen}
        onComplete={() => setIntroOpen(false)}
        dashboard={dashboard}
      />

      {/* Interactive CCTV Video Playback & Frame Capture Modal */}
      <CctvReplayModal
        isOpen={cctvOpen}
        onClose={() => setCctvOpen(false)}
        caseNumber={dashboard.caseNumber}
      />

      {/* Hacked Suspect Smartphone App Modal */}
      <SuspectPhoneModal
        isOpen={phoneOpen}
        onClose={() => setPhoneOpen(false)}
        caseNumber={dashboard.caseNumber}
      />

      {/* Live Detective Police Wire Chatter Dock */}
      <RadioChatter />
    </div>
  );
};
