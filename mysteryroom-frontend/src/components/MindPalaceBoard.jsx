import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  X,
  AlertTriangle,
  Zap,
  ShieldCheck,
  Link2,
  Sparkles,
  RotateCcw,
  Eye,
  LayoutGrid,
  GitCommitHorizontal
} from 'lucide-react';
import { SuspectAvatar } from './ThemedThumbnails';
import { sfx } from '../utils/soundEffects';
import toast from 'react-hot-toast';

export const MindPalaceBoard = ({ isOpen, onClose, caseNumber = "CASE #001" }) => {
  const [boardMode, setBoardMode] = useState('interactive'); // 'interactive' | 'cards'
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedConnection, setSelectedConnection] = useState(null);

  // Interactive string-linking state
  const storageKey = `mr_mindpalace_links_${caseNumber}`;
  const [linkedIds, setLinkedIds] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [draggingFromId, setDraggingFromId] = useState(null);
  const [pointerPos, setPointerPos] = useState({ x: 0, y: 0 });
  const [wrongTargetId, setWrongTargetId] = useState(null);
  const [lineCoords, setLineCoords] = useState({});

  const boardRef = useRef(null);
  const leftPinRefs = useRef({});
  const rightPinRefs = useRef({});

  const isCase2 = caseNumber.includes('002');
  const isCase3 = caseNumber.includes('003');

  const connections = useMemo(() => (isCase3 ? [
    {
      id: 'tariq_override',
      type: 'contradiction',
      color: '#EF4444',
      suspect: 'Tariq Mehmood',
      suspectRole: 'Chief Security',
      evidenceTitle: 'Guard Console Override Log',
      claim: 'Claimed he patrolled the south perimeter outside all night.',
      reality: 'Security Matrix Log proves Tariq used his own biometric thumbprint at 00:04 AM to loop cameras!',
      status: 'SHATTERED ALIBI'
    },
    {
      id: 'tariq_garage',
      type: 'contradiction',
      color: '#EF4444',
      suspect: 'Tariq Mehmood',
      suspectRole: 'Chief Security',
      evidenceTitle: 'Garage Gate Tire & Mud Cast',
      claim: 'Denied entering the building or garage after midnight.',
      reality: 'Security SUV #04 (exclusively Tariq\'s) exited underground bay at 00:22 AM right after drone launch!',
      status: 'FALSE PATROL LOG'
    },
    {
      id: 'tariq_revenge',
      type: 'motive',
      color: '#F59E0B',
      suspect: 'Tariq Mehmood',
      suspectRole: 'Chief Security',
      evidenceTitle: 'Promotion Rejection Memo',
      claim: 'Denied holding any grudge against the Dean.',
      reality: 'Found crumpled letter + Dean\'s dismissal audit proving 12-year Revenge motive!',
      status: 'PRIMARY MOTIVE: REVENGE'
    },
    {
      id: 'elena_alibi',
      type: 'alibi',
      color: '#10B981',
      suspect: 'Elena Rostova',
      suspectRole: 'Crypto Fellow',
      evidenceTitle: 'Elena\'s Symposium Roll',
      claim: 'Claimed she was lecturing at the Main Auditorium.',
      reality: 'Signed roll with 80 witnesses confirms she spoke continuously until 01:30 AM.',
      status: 'ALIBI VERIFIED'
    },
    {
      id: 'zoya_framed',
      type: 'alibi',
      color: '#10B981',
      suspect: 'Zoya Khan',
      suspectRole: 'Dean\'s Assistant',
      evidenceTitle: 'Cloned Master Badge Alert',
      claim: 'Reported her badge stolen at 21:15 PM.',
      reality: 'Cloning detector confirms her badge was duplicated at Security Terminal #1 by Tariq!',
      status: 'FRAMED / INNOCENT'
    }
  ] : isCase2 ? [
    {
      id: 'zayn_breaker',
      type: 'contradiction',
      color: '#EF4444',
      suspect: 'Zayn Farooq',
      suspectRole: 'Network Admin',
      evidenceTitle: 'Breaker Substation Bypass Log',
      claim: 'Claimed he went straight home at 11:00 PM.',
      reality: 'Substation access log proves Zayn used his admin override card at 01:52 AM to trip Breaker #4!',
      status: 'SHATTERED ALIBI'
    },
    {
      id: 'zayn_isp',
      type: 'contradiction',
      color: '#EF4444',
      suspect: 'Zayn Farooq',
      suspectRole: 'Network Admin',
      evidenceTitle: 'Home ISP Bandwidth Audit',
      claim: 'Claimed he streamed Netflix movies all night at home.',
      reality: 'Telecom ISP subpoena shows 0 bytes of traffic on his home IP between 23:00 and 04:30 AM!',
      status: 'FABRICATED ALIBI'
    },
    {
      id: 'zayn_ledger',
      type: 'motive',
      color: '#F59E0B',
      suspect: 'Zayn Farooq',
      suspectRole: 'Network Admin',
      evidenceTitle: 'Grade-Tampering Wire Ledger',
      claim: 'Denied having any motive to attack the server vault.',
      reality: 'Secret ledger logged $20,000 in bribes to alter grades. Blackout was a cover-up before audit!',
      status: 'PRIMARY MOTIVE: COVER-UP'
    },
    {
      id: 'nadia_alibi',
      type: 'alibi',
      color: '#10B981',
      suspect: 'Prof. Nadia Vance',
      suspectRole: 'Cybersecurity Head',
      evidenceTitle: 'Firewall Penetration Test Report',
      claim: 'Claimed she only ran tests on an isolated sandbox.',
      reality: 'Packet logs confirm all pen-tests stayed on loopback 127.0.0.1 and never touched production.',
      status: 'ALIBI VERIFIED'
    },
    {
      id: 'bilal_alibi',
      type: 'alibi',
      color: '#10B981',
      suspect: 'Bilal Ahmed',
      suspectRole: 'Electrical Specialist',
      evidenceTitle: 'Diesel Generator Diagnostic Log',
      claim: 'Claimed he rushed to reset the backup generator.',
      reality: 'Generator panel confirms Bilal manually engaged the auxiliary diesel sequence at 01:55 AM.',
      status: 'ALIBI VERIFIED'
    }
  ] : [
    {
      id: 'hamza_rfid',
      type: 'contradiction',
      color: '#EF4444',
      suspect: 'Hamza Raza',
      suspectRole: 'Lab Assistant',
      evidenceTitle: 'Lab 3 Electronic Access Log',
      claim: 'Claimed he locked up and went straight home at 6:00 PM.',
      reality: 'Door terminal recorded Hamza swiping RFID Card #4092 at 21:47 PM!',
      status: 'SHATTERED ALIBI'
    },
    {
      id: 'hamza_cafe',
      type: 'contradiction',
      color: '#EF4444',
      suspect: 'Hamza Raza',
      suspectRole: 'Lab Assistant',
      evidenceTitle: 'Campus Café Register Receipt',
      claim: 'Claimed he was sleeping in his bedroom at 22:00 PM.',
      reality: 'POS receipt shows Hamza bought 2 caramel coffees at 22:10 PM using his Visa card!',
      status: 'FALSE STATEMENT'
    },
    {
      id: 'hamza_email',
      type: 'motive',
      color: '#F59E0B',
      suspect: 'Hamza Raza',
      suspectRole: 'Lab Assistant',
      evidenceTitle: 'Confidential TechNova Acquisition Email',
      claim: 'Claimed he had no reason to steal Ayesha\'s prototype.',
      reality: 'TechNova offered Hamza a $15,000 corporate bounty upon handover of the SmartAttend drive!',
      status: 'PRIMARY MOTIVE: MONEY'
    },
    {
      id: 'kamran_alibi',
      type: 'alibi',
      color: '#10B981',
      suspect: 'Dr. Kamran Shah',
      suspectRole: 'Senior Professor',
      evidenceTitle: 'Faculty Banquet Program & Receipt',
      claim: 'Claimed he attended the Dean\'s Annual Faculty Dinner.',
      reality: 'Official dinner roll confirms Dr. Shah was seated at the head table from 18:30 to 22:30 PM.',
      status: 'ALIBI VERIFIED'
    },
    {
      id: 'sana_alibi',
      type: 'alibi',
      color: '#10B981',
      suspect: 'Sana Tariq',
      suspectRole: 'Classmate Rival',
      evidenceTitle: 'Printed Chat History',
      claim: 'Admitted past arguments but denied stealing the USB.',
      reality: 'Mediation notes show dispute was resolved weeks ago; she had no late-night lab access.',
      status: 'RED HERRING DISMISSED'
    }
  ]), [isCase2]);

  // Deterministic shuffled right-hand Evidence order so puzzle requires matching!
  const shuffledEvidencePins = useMemo(() => {
    const order = [2, 4, 0, 3, 1];
    return order.filter((idx) => idx < connections.length).map((idx) => connections[idx]);
  }, [connections]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(linkedIds));
    } catch {}
  }, [linkedIds, storageKey]);

  const computeCoordinates = useCallback(() => {
    if (!boardRef.current) return;
    const boardRect = boardRef.current.getBoundingClientRect();
    const scrollTop = boardRef.current.scrollTop;
    const scrollLeft = boardRef.current.scrollLeft;

    const next = {};
    connections.forEach((c) => {
      const leftEl = leftPinRefs.current[c.id];
      const rightEl = rightPinRefs.current[c.id];
      if (leftEl && rightEl) {
        const lr = leftEl.getBoundingClientRect();
        const rr = rightEl.getBoundingClientRect();
        next[c.id] = {
          x1: lr.left - boardRect.left + lr.width / 2 + scrollLeft,
          y1: lr.top - boardRect.top + lr.height / 2 + scrollTop,
          x2: rr.left - boardRect.left + rr.width / 2 + scrollLeft,
          y2: rr.top - boardRect.top + rr.height / 2 + scrollTop
        };
      }
    });
    setLineCoords(next);
  }, [connections]);

  useEffect(() => {
    if (!isOpen || boardMode !== 'interactive') return;
    const timer = setTimeout(computeCoordinates, 80);
    window.addEventListener('resize', computeCoordinates);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', computeCoordinates);
    };
  }, [isOpen, boardMode, linkedIds, computeCoordinates]);

  if (!isOpen) return null;

  const handleBoardMouseMove = (e) => {
    if (!draggingFromId || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    setPointerPos({
      x: e.clientX - rect.left + boardRef.current.scrollLeft,
      y: e.clientY - rect.top + boardRef.current.scrollTop
    });
  };

  const handleStartLink = (connId, e) => {
    if (linkedIds.includes(connId)) return;
    sfx.playClick();
    setDraggingFromId(connId);
    if (boardRef.current && e) {
      const rect = boardRef.current.getBoundingClientRect();
      setPointerPos({
        x: e.clientX - rect.left + boardRef.current.scrollLeft,
        y: e.clientY - rect.top + boardRef.current.scrollTop
      });
    }
  };

  const handleCompleteLink = (targetEvidenceId) => {
    if (!draggingFromId) return;

    if (draggingFromId === targetEvidenceId) {
      const matched = connections.find((c) => c.id === targetEvidenceId);
      setLinkedIds((prev) => (prev.includes(targetEvidenceId) ? prev : [...prev, targetEvidenceId]));
      setSelectedConnection(matched);
      setDraggingFromId(null);

      if (matched.type === 'contradiction') {
        sfx.playContradiction();
        toast.success(`⚡ CONTRADICTION LINKED: ${matched.status}!`);
      } else if (matched.type === 'motive') {
        sfx.playEvidenceFound();
        toast.success(`💰 MOTIVE EXPOSED: ${matched.status}!`);
      } else {
        sfx.playPuzzleSuccess();
        toast.success(`✅ ALIBI VERIFIED: ${matched.suspect}`);
      }
    } else {
      sfx.playError();
      setWrongTargetId(targetEvidenceId);
      setTimeout(() => setWrongTargetId(null), 500);
      toast.error('No forensic link between those two pins! Try matching the clue.');
      setDraggingFromId(null);
    }
  };

  const handleRevealAll = () => {
    sfx.playBreakthrough();
    setLinkedIds(connections.map((c) => c.id));
    toast.success('All Mind Palace strings revealed!');
  };

  const handleResetBoard = () => {
    sfx.playClick();
    setLinkedIds([]);
    setSelectedConnection(null);
    setDraggingFromId(null);
  };

  const filteredConnections = connections.filter((c) => {
    if (activeFilter === 'contradictions') return c.type === 'contradiction';
    if (activeFilter === 'alibis') return c.type === 'alibi';
    if (activeFilter === 'motives') return c.type === 'motive';
    return true;
  });

  const allSolved = linkedIds.length === connections.length;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 130,
      backgroundColor: 'rgba(5, 3, 16, 0.96)',
      backdropFilter: 'blur(18px)',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.15rem',
      overflow: 'hidden'
    }}>
      {/* Top Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: '0.8rem',
        borderBottom: '1px solid var(--glass-border)',
        marginBottom: '0.85rem',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            backgroundColor: 'rgba(255, 92, 168, 0.2)',
            border: '1px solid var(--secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--secondary)'
          }}>
            <Brain size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.72rem', color: 'var(--secondary)', fontFamily: 'var(--font-tech)', letterSpacing: '0.1em' }}>
              DETECTIVE MIND PALACE • {linkedIds.length}/{connections.length} STRINGS LINKED
            </div>
            <h2 style={{ fontSize: '1.3rem', color: '#FFFFFF', margin: 0 }}>
              Interactive Evidence String Board
            </h2>
          </div>
        </div>

        {/* Mode Switcher & Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => { sfx.playClick(); setBoardMode('interactive'); }}
            className="btn btn-sm"
            style={{
              background: boardMode === 'interactive' ? 'rgba(124, 92, 255, 0.3)' : 'rgba(255,255,255,0.05)',
              borderColor: boardMode === 'interactive' ? 'var(--primary)' : 'var(--glass-border)',
              color: '#fff',
              gap: '0.35rem'
            }}
          >
            <GitCommitHorizontal size={15} /> Connect Strings
          </button>

          <button
            onClick={() => { sfx.playClick(); setBoardMode('cards'); }}
            className="btn btn-sm"
            style={{
              background: boardMode === 'cards' ? 'rgba(34, 211, 238, 0.25)' : 'rgba(255,255,255,0.05)',
              borderColor: boardMode === 'cards' ? 'var(--cyan)' : 'var(--glass-border)',
              color: '#fff',
              gap: '0.35rem'
            }}
          >
            <LayoutGrid size={15} /> Summary Cards
          </button>

          {boardMode === 'interactive' && (
            <>
              <button
                onClick={handleRevealAll}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '0.76rem', gap: '0.3rem', borderColor: 'rgba(251, 191, 36, 0.45)', color: 'var(--amber)' }}
              >
                <Eye size={14} /> Auto-Link All
              </button>
              <button
                onClick={handleResetBoard}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '0.76rem', gap: '0.3rem' }}
              >
                <RotateCcw size={14} /> Reset
              </button>
            </>
          )}

          <button
            onClick={onClose}
            className="btn btn-secondary btn-sm"
            style={{ padding: '0.45rem', borderRadius: '50%' }}
            aria-label="Close Mind Palace"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Instruction / Progress Strip */}
      {boardMode === 'interactive' && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.55rem 1rem',
          borderRadius: 'var(--radius-md)',
          backgroundColor: allSolved ? 'rgba(52, 211, 153, 0.14)' : 'rgba(124, 92, 255, 0.12)',
          border: allSolved ? '1px solid var(--emerald)' : '1px solid rgba(124, 92, 255, 0.35)',
          marginBottom: '0.85rem',
          flexWrap: 'wrap',
          gap: '0.5rem'
        }}>
          <div style={{ fontSize: '0.84rem', color: allSolved ? 'var(--emerald)' : '#E2E8F0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={16} color={allSolved ? '#34D399' : '#FBBF24'} />
            {allSolved
              ? 'MIND PALACE 100% SOLVED! Every suspect claim and forensic clue is now connected!'
              : draggingFromId
              ? 'Now click the matching EVIDENCE PIN on the right column to snap the neon string!'
              : 'Click any SUSPECT CLAIM on the left, then click the matching EVIDENCE on the right to link them!'}
          </div>

          <div style={{ fontSize: '0.78rem', fontFamily: 'var(--font-tech)', color: 'var(--cyan)' }}>
            🔴 Contradiction • 🟡 Motive • 🟢 Verified Alibi
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* MODE 1: INTERACTIVE TWO-COLUMN PIN-LINKING STRING BOARD     */}
      {/* ========================================================== */}
      {boardMode === 'interactive' ? (
        <div
          ref={boardRef}
          onMouseMove={handleBoardMouseMove}
          onScroll={computeCoordinates}
          style={{
            flexGrow: 1,
            borderRadius: 'var(--radius-lg)',
            border: '2px solid rgba(124, 92, 255, 0.4)',
            boxShadow: '0 0 40px rgba(0, 0, 0, 0.8), inset 0 0 60px rgba(15, 12, 41, 0.9)',
            background: 'radial-gradient(circle at center, #140e30 0%, #070514 100%)',
            position: 'relative',
            overflowY: 'auto',
            padding: '1.25rem'
          }}
        >
          {/* SVG Neon Threads Layer */}
          <svg
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              zIndex: 5,
              minHeight: '520px'
            }}
          >
            <defs>
              <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Locked Solved Neon Strings */}
            {linkedIds.map((id) => {
              const coord = lineCoords[id];
              const conn = connections.find((c) => c.id === id);
              if (!coord || !conn) return null;
              const midX = (coord.x1 + coord.x2) / 2;
              const pathD = `M ${coord.x1} ${coord.y1} C ${midX} ${coord.y1}, ${midX} ${coord.y2}, ${coord.x2} ${coord.y2}`;
              return (
                <path
                  key={id}
                  d={pathD}
                  fill="none"
                  stroke={conn.color}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  filter="url(#neonGlow)"
                />
              );
            })}

            {/* Live Elastic Wire Tracking Mouse Cursor */}
            {draggingFromId && lineCoords[draggingFromId] && (
              <line
                x1={lineCoords[draggingFromId].x1}
                y1={lineCoords[draggingFromId].y1}
                x2={pointerPos.x}
                y2={pointerPos.y}
                stroke="#22D3EE"
                strokeWidth="3"
                strokeDasharray="7 5"
                filter="url(#neonGlow)"
              />
            )}
          </svg>

          {/* Two Columns: Suspect Claims (Left) vs Evidence Pins (Right) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(20px, 8%) minmax(0, 1fr)',
            gap: '0.45rem',
            alignItems: 'center',
            position: 'relative',
            zIndex: 10
          }}>
            {/* LEFT COLUMN: SUSPECT CLAIMS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-tech)', color: 'var(--secondary)', letterSpacing: '0.1em' }}>
                1. SUSPECT STATEMENTS &amp; ALIBIS
              </div>
              {connections.map((conn) => {
                const isLinked = linkedIds.includes(conn.id);
                const isDraggingThis = draggingFromId === conn.id;
                return (
                  <motion.div
                    key={conn.id}
                    whileHover={!isLinked ? { x: 4 } : {}}
                    onClick={(e) => isLinked ? setSelectedConnection(conn) : handleStartLink(conn.id, e)}
                    style={{
                      padding: '0.8rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: isLinked
                        ? `${conn.color}18`
                        : isDraggingThis
                        ? 'rgba(34, 211, 238, 0.2)'
                        : 'rgba(20, 17, 45, 0.9)',
                      border: isLinked
                        ? `2px solid ${conn.color}`
                        : isDraggingThis
                        ? '2px solid var(--cyan)'
                        : '1px solid var(--glass-border)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      position: 'relative',
                      boxShadow: isDraggingThis ? '0 0 20px var(--cyan-glow)' : '0 4px 14px rgba(0,0,0,0.5)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0 }}>
                      <div style={{ transform: 'scale(0.85)', flexShrink: 0 }}>
                        <SuspectAvatar name={conn.suspect} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#FFFFFF' }}>
                          {conn.suspect}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', lineHeight: 1.35 }}>
                          &ldquo;{conn.claim}&rdquo;
                        </div>
                      </div>
                    </div>

                    {/* Right Anchor Pin Dot */}
                    <div
                      ref={(el) => { leftPinRefs.current[conn.id] = el; }}
                      style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        flexShrink: 0,
                        backgroundColor: isLinked ? conn.color : isDraggingThis ? 'var(--cyan)' : '#334155',
                        border: '2px solid #FFFFFF',
                        boxShadow: isLinked ? `0 0 12px ${conn.color}` : isDraggingThis ? '0 0 12px var(--cyan)' : 'none'
                      }}
                    />
                  </motion.div>
                );
              })}
            </div>

            {/* CENTER GAP FOR NEON STRINGS */}
            <div />

            {/* RIGHT COLUMN: SHUFFLED EVIDENCE PINS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-tech)', color: 'var(--cyan)', letterSpacing: '0.1em', textAlign: 'right' }}>
                2. MATCHING FORENSIC CLUES
              </div>
              {shuffledEvidencePins.map((conn) => {
                const isLinked = linkedIds.includes(conn.id);
                const isWrong = wrongTargetId === conn.id;
                return (
                  <motion.div
                    key={conn.id}
                    whileHover={draggingFromId && !isLinked ? { x: -4, scale: 1.02 } : {}}
                    className={isWrong ? 'animate-shake' : ''}
                    onClick={() => isLinked ? setSelectedConnection(conn) : handleCompleteLink(conn.id)}
                    style={{
                      padding: '0.85rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: isLinked
                        ? `${conn.color}18`
                        : isWrong
                        ? 'rgba(239, 68, 68, 0.25)'
                        : draggingFromId
                        ? 'rgba(34, 211, 238, 0.12)'
                        : 'rgba(20, 17, 45, 0.9)',
                      border: isLinked
                        ? `2px solid ${conn.color}`
                        : isWrong
                        ? '2px solid var(--rose)'
                        : draggingFromId
                        ? '1px dashed var(--cyan)'
                        : '1px solid var(--glass-border)',
                      cursor: draggingFromId || isLinked ? 'pointer' : 'default',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      minHeight: '72px',
                      boxShadow: '0 4px 14px rgba(0,0,0,0.5)'
                    }}
                  >
                    {/* Left Anchor Pin Dot */}
                    <div
                      ref={(el) => { rightPinRefs.current[conn.id] = el; }}
                      style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        flexShrink: 0,
                        backgroundColor: isLinked ? conn.color : draggingFromId ? 'var(--cyan)' : '#334155',
                        border: '2px solid #FFFFFF',
                        boxShadow: isLinked ? `0 0 12px ${conn.color}` : 'none'
                      }}
                    />

                    <div style={{ flexGrow: 1 }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Link2 size={14} color={isLinked ? conn.color : 'var(--cyan)'} />
                        {conn.evidenceTitle}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: isLinked ? conn.color : 'var(--text-muted)', marginTop: '0.2rem' }}>
                        {isLinked ? `${conn.status} — Click to read verdict` : draggingFromId ? 'Click here to connect string!' : 'Select a suspect on the left first'}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* ========================================================== */
        /* MODE 2: SUMMARY DEDUCTION CARDS GRID                       */
        /* ========================================================== */
        <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, overflow: 'hidden' }}>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.85rem', flexWrap: 'wrap' }}>
            {[
              { id: 'all', label: 'All', count: connections.length },
              { id: 'contradictions', label: '🔴 Contradictions', count: connections.filter((c) => c.type === 'contradiction').length },
              { id: 'alibis', label: '🟢 Verified Alibis', count: connections.filter((c) => c.type === 'alibi').length },
              { id: 'motives', label: '🟡 Motives', count: connections.filter((c) => c.type === 'motive').length }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => { sfx.playClick(); setActiveFilter(f.id); }}
                style={{
                  padding: '0.35rem 0.85rem',
                  borderRadius: '9999px',
                  border: activeFilter === f.id ? '1px solid var(--cyan)' : '1px solid var(--glass-border)',
                  backgroundColor: activeFilter === f.id ? 'rgba(34, 211, 238, 0.18)' : 'rgba(255, 255, 255, 0.05)',
                  color: activeFilter === f.id ? 'var(--cyan)' : 'var(--text-light)',
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-tech)',
                  cursor: 'pointer'
                }}
              >
                {f.label} ({f.count})
              </button>
            ))}
          </div>

          <div style={{
            flexGrow: 1,
            borderRadius: 'var(--radius-lg)',
            border: '2px solid rgba(124, 92, 255, 0.4)',
            background: 'radial-gradient(circle at center, #130d2d 0%, #080616 100%)',
            overflowY: 'auto',
            padding: '1.25rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1rem',
            alignContent: 'start'
          }}>
            {filteredConnections.map((conn) => (
              <motion.div
                key={conn.id}
                whileHover={{ scale: 1.02, y: -3 }}
                onClick={() => { sfx.playScan(); setSelectedConnection(conn); }}
                className="glass-card"
                style={{
                  padding: '1.15rem',
                  border: `2px solid ${conn.color}`,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{
                    fontFamily: 'var(--font-tech)',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: conn.color,
                    backgroundColor: `${conn.color}20`,
                    padding: '0.2rem 0.6rem',
                    borderRadius: '9999px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}>
                    {conn.type === 'contradiction' && <AlertTriangle size={12} />}
                    {conn.type === 'alibi' && <ShieldCheck size={12} />}
                    {conn.type === 'motive' && <Zap size={12} />}
                    {conn.status}
                  </span>
                </div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#FFFFFF' }}>
                  {conn.suspect} &harr; {conn.evidenceTitle}
                </div>
                <div style={{ fontSize: '0.83rem', color: conn.color }}>{conn.reality}</div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Connection Detail Modal Drawer */}
      <AnimatePresence>
        {selectedConnection && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="glass-card"
            style={{
              marginTop: '0.85rem',
              padding: '1rem 1.5rem',
              backgroundColor: 'rgba(15, 12, 41, 0.98)',
              border: `2px solid ${selectedConnection.color}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              flexWrap: 'wrap'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.2rem' }}>
                <span className="badge" style={{ background: selectedConnection.color, color: '#090d16', fontWeight: 800 }}>
                  {selectedConnection.status}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--cyan)', fontFamily: 'var(--font-tech)' }}>
                  {selectedConnection.suspect} &harr; {selectedConnection.evidenceTitle}
                </span>
              </div>
              <p style={{ color: 'var(--text-light)', fontSize: '0.88rem', margin: 0 }}>
                {selectedConnection.reality}
              </p>
            </div>

            <button onClick={() => setSelectedConnection(null)} className="btn btn-primary btn-sm">
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
