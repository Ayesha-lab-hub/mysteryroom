import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { investigationsApi } from '../api/investigationsApi';
import { ScoreGauge } from '../components/ScoreGauge';
import { SkeletonLoader } from '../components/SkeletonLoader';
import {
  Award,
  CheckCircle2,
  XCircle,
  FileText,
  UserCheck,
  ShieldCheck,
  ArrowRight,
  FolderGit2,
  History,
  Sparkles,
  KeyRound,
  FileSearch
} from 'lucide-react';
import toast from 'react-hot-toast';

export const Result = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const data = await investigationsApi.getResult(id);
        setResult(data);

        // Fire festive confetti if the culprit was correctly identified!
        if (data.isCulpritCorrect) {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#7C5CFF', '#FF5CA8', '#22D3EE', '#34D399', '#FBBF24']
          });
        }
      } catch (err) {
        toast.error('Failed to load investigation results');
        navigate('/cases');
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [id, navigate]);

  if (loading) {
    return (
      <div style={{ padding: '2.5rem 0' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <SkeletonLoader count={2} height="320px" />
        </div>
      </div>
    );
  }

  if (!result) return null;

  const { scoreBreakdown } = result;

  return (
    <div style={{ padding: '2.5rem 0', minHeight: '85vh' }}>
      <div className="container" style={{ maxWidth: '980px' }}>
        {/* Top Celebration Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="glass-card"
          style={{
            padding: '2.5rem',
            textAlign: 'center',
            marginBottom: '2rem',
            border: result.isCulpritCorrect
              ? '1px solid rgba(52, 211, 153, 0.4)'
              : '1px solid rgba(251, 113, 133, 0.4)',
            boxShadow: result.isCulpritCorrect
              ? '0 10px 40px rgba(52, 211, 153, 0.2)'
              : '0 10px 40px rgba(251, 113, 133, 0.2)'
          }}
        >
          <div className="glass-card-glow" />

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: result.isCulpritCorrect ? 'var(--emerald)' : 'var(--coral)',
            fontFamily: 'var(--font-tech)',
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
            letterSpacing: '0.08em'
          }}>
            <Award size={16} /> FORENSIC VERDICT REPORT: {result.caseNumber}
          </div>

          <h1 style={{ fontSize: '2.25rem', color: '#FFFFFF', marginBottom: '0.5rem' }}>
            {result.isCulpritCorrect ? 'CASE CRACKED!' : 'INVESTIGATION CONCLUDED'}
          </h1>

          <p style={{ color: 'var(--text-light)', maxWidth: '620px', margin: '0 auto 2rem auto', fontSize: '0.95rem' }}>
            {result.isCulpritCorrect
              ? 'Outstanding detective work! Your accusation against the true culprit was substantiated by forensic evidence.'
              : 'The investigation has concluded. Review the official forensic post-mortem below to inspect the true culprit and missing clues.'}
          </p>

          {/* Circular Score Gauge */}
          <div style={{ margin: '1rem 0 2rem 0' }}>
            <ScoreGauge score={result.totalScore} size={200} />
          </div>

          {/* Quick Metrics Chips */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1.25rem',
            flexWrap: 'wrap',
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: result.isCulpritCorrect ? 'var(--emerald)' : 'var(--coral)',
              fontSize: '0.85rem',
              fontFamily: 'var(--font-tech)'
            }}>
              {result.isCulpritCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
              Culprit: {result.isCulpritCorrect ? 'MATCHED' : 'INCORRECT'}
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: result.isMotiveCorrect ? 'var(--emerald)' : 'var(--amber)',
              fontSize: '0.85rem',
              fontFamily: 'var(--font-tech)'
            }}>
              {result.isMotiveCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
              Motive: {result.isMotiveCorrect ? 'CORRECT' : 'INCORRECT'}
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'var(--cyan)',
              fontSize: '0.85rem',
              fontFamily: 'var(--font-tech)'
            }}>
              <FileSearch size={16} />
              Evidence Found: {result.evidenceDiscoveredCount} / {result.totalEvidenceCount}
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'var(--primary)',
              fontSize: '0.85rem',
              fontFamily: 'var(--font-tech)'
            }}>
              <KeyRound size={16} />
              Puzzles Cracked: {result.puzzlesSolvedCount} / {result.totalPuzzleCount}
            </div>
          </div>
        </motion.div>

        {/* Detailed Score Breakdown Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="glass-card"
          style={{ padding: '2rem', marginBottom: '2rem' }}
        >
          <div className="glass-card-glow" />

          <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '1.25rem' }}>
            Score Breakdown (100 Points Matrix)
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* 1. Culprit */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                <span style={{ color: 'var(--text-light)', fontWeight: 600 }}>Prime Culprit Identification</span>
                <span style={{ fontFamily: 'var(--font-tech)', color: scoreBreakdown.culpritScore > 0 ? 'var(--emerald)' : 'var(--coral)', fontWeight: 700 }}>
                  {scoreBreakdown.culpritScore} / 40 PTS
                </span>
              </div>
              <div style={{ height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '9999px', overflow: 'hidden' }}>
                <div style={{
                  width: `${(scoreBreakdown.culpritScore / 40) * 100}%`,
                  height: '100%',
                  backgroundColor: scoreBreakdown.culpritScore > 0 ? 'var(--emerald)' : 'var(--coral)',
                  borderRadius: '9999px',
                  boxShadow: `0 0 10px ${scoreBreakdown.culpritScore > 0 ? 'var(--emerald-glow)' : 'var(--coral-glow)'}`
                }} />
              </div>
            </div>

            {/* 2. Motive */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                <span style={{ color: 'var(--text-light)', fontWeight: 600 }}>Criminal Motive Assessment</span>
                <span style={{ fontFamily: 'var(--font-tech)', color: scoreBreakdown.motiveScore > 0 ? 'var(--emerald)' : 'var(--amber)', fontWeight: 700 }}>
                  {scoreBreakdown.motiveScore} / 20 PTS
                </span>
              </div>
              <div style={{ height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '9999px', overflow: 'hidden' }}>
                <div style={{
                  width: `${(scoreBreakdown.motiveScore / 20) * 100}%`,
                  height: '100%',
                  backgroundColor: scoreBreakdown.motiveScore > 0 ? 'var(--emerald)' : 'var(--amber)',
                  borderRadius: '9999px',
                  boxShadow: `0 0 10px ${scoreBreakdown.motiveScore > 0 ? 'var(--emerald-glow)' : 'var(--amber-glow)'}`
                }} />
              </div>
            </div>

            {/* 3. Supporting Evidence */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                <span style={{ color: 'var(--text-light)', fontWeight: 600 }}>Key Supporting Evidence Selection (-2 per irrelevant item)</span>
                <span style={{ fontFamily: 'var(--font-tech)', color: 'var(--cyan)', fontWeight: 700 }}>
                  {scoreBreakdown.supportingEvidenceScore} / 20 PTS
                </span>
              </div>
              <div style={{ height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '9999px', overflow: 'hidden' }}>
                <div style={{
                  width: `${(scoreBreakdown.supportingEvidenceScore / 20) * 100}%`,
                  height: '100%',
                  backgroundColor: 'var(--cyan)',
                  borderRadius: '9999px',
                  boxShadow: '0 0 10px var(--cyan-glow)'
                }} />
              </div>
            </div>

            {/* 4. Evidence Discovery */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                <span style={{ color: 'var(--text-light)', fontWeight: 600 }}>Crime Scene Survey & Discovery Proportion</span>
                <span style={{ fontFamily: 'var(--font-tech)', color: 'var(--primary)', fontWeight: 700 }}>
                  {scoreBreakdown.evidenceDiscoveryScore} / 10 PTS
                </span>
              </div>
              <div style={{ height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '9999px', overflow: 'hidden' }}>
                <div style={{
                  width: `${(scoreBreakdown.evidenceDiscoveryScore / 10) * 100}%`,
                  height: '100%',
                  backgroundColor: 'var(--primary)',
                  borderRadius: '9999px',
                  boxShadow: '0 0 10px var(--primary-glow)'
                }} />
              </div>
            </div>

            {/* 5. Puzzles Solved */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                <span style={{ color: 'var(--text-light)', fontWeight: 600 }}>Ciphers & Decryption Puzzles Solved</span>
                <span style={{ fontFamily: 'var(--font-tech)', color: 'var(--secondary)', fontWeight: 700 }}>
                  {scoreBreakdown.puzzleScore} / 10 PTS
                </span>
              </div>
              <div style={{ height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: '9999px', overflow: 'hidden' }}>
                <div style={{
                  width: `${(scoreBreakdown.puzzleScore / 10) * 100}%`,
                  height: '100%',
                  backgroundColor: 'var(--secondary)',
                  borderRadius: '9999px',
                  boxShadow: '0 0 10px var(--secondary-glow)'
                }} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Revealed Official Case Solution */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="glass-card"
          style={{ padding: '2rem', marginBottom: '2.5rem' }}
        >
          <div className="glass-card-glow" />

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--cyan)',
            fontFamily: 'var(--font-tech)',
            fontSize: '0.85rem',
            marginBottom: '0.75rem'
          }}>
            <ShieldCheck size={18} /> BUREAU POST-MORTEM DOSSIER
          </div>

          <h3 style={{ fontSize: '1.35rem', color: '#FFFFFF', marginBottom: '1.25rem' }}>
            The True Crime Solution
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1rem',
            marginBottom: '1.5rem'
          }}>
            <div style={{
              backgroundColor: 'rgba(15, 12, 41, 0.6)',
              padding: '1rem 1.25rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--glass-border)'
            }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-tech)', textTransform: 'uppercase' }}>
                Official Culprit
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--emerald)' }}>
                {result.realCulpritName}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
                {result.realCulpritOccupation}
              </div>
            </div>

            <div style={{
              backgroundColor: 'rgba(15, 12, 41, 0.6)',
              padding: '1rem 1.25rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--glass-border)'
            }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-tech)', textTransform: 'uppercase' }}>
                Official Motive
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--amber)' }}>
                {result.realMotive}
              </div>
            </div>
          </div>

          {/* Crime Explanation */}
          <div style={{
            backgroundColor: 'rgba(15, 12, 41, 0.6)',
            padding: '1.25rem 1.5rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--glass-border)',
            marginBottom: '1.5rem',
            lineHeight: 1.7,
            color: 'var(--text-light)',
            fontSize: '0.925rem'
          }}>
            <strong style={{ color: '#FFFFFF' }}>Chronological Chain of Events: </strong>
            {result.realSolutionExplanation}
          </div>

          {/* Key Evidence Items */}
          <div>
            <div style={{
              fontSize: '0.8rem',
              fontFamily: 'var(--font-tech)',
              color: 'var(--cyan)',
              textTransform: 'uppercase',
              marginBottom: '0.65rem'
            }}>
              Official Key Supporting Evidence Items:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {result.keyEvidenceTitles && result.keyEvidenceTitles.map((title, idx) => (
                <span
                  key={idx}
                  className="badge"
                  style={{
                    backgroundColor: 'rgba(52, 211, 153, 0.1)',
                    color: 'var(--emerald)',
                    border: '1px solid rgba(52, 211, 153, 0.3)',
                    padding: '0.4rem 0.75rem'
                  }}
                >
                  <CheckCircle2 size={13} />
                  {title}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem',
          flexWrap: 'wrap'
        }}>
          <Link to="/cases" className="btn btn-primary btn-lg">
            <FolderGit2 size={18} />
            Investigate Another Case
          </Link>
          <Link to="/history" className="btn btn-secondary btn-lg">
            <History size={18} />
            View Service Record
          </Link>
        </div>
      </div>
    </div>
  );
};
