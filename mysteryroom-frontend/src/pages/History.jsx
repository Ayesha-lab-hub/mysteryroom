import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { investigationsApi } from '../api/investigationsApi';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { EmptyState } from '../components/EmptyState';
import { useAuth } from '../context/AuthContext';
import {
  History as HistoryIcon,
  Award,
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw,
  Calendar,
  Clock,
  ArrowRight,
  Shield
} from 'lucide-react';
import toast from 'react-hot-toast';

export const History = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await investigationsApi.getMyHistory();
        setHistory(data);
      } catch (err) {
        toast.error('Failed to load investigation history');
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return 'Active Now';
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div style={{ padding: '2.5rem 0', minHeight: '85vh' }}>
      <div className="container" style={{ maxWidth: '980px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: '2.5rem' }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--cyan)',
            fontFamily: 'var(--font-tech)',
            fontSize: '0.85rem',
            marginBottom: '0.5rem'
          }}>
            <Shield size={16} />
            DETECTIVE BUREAU ARCHIVES
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div>
              <h1 style={{ fontSize: '2.25rem', color: '#FFFFFF', marginBottom: '0.5rem' }}>
                Investigation History
              </h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                Service log and closed case records for Detective <strong style={{ color: 'var(--text-main)' }}>{user?.username}</strong>.
              </p>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem',
              background: 'rgba(255, 255, 255, 0.04)',
              padding: '0.75rem 1.25rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--glass-border)'
            }}>
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Total Filed
                </div>
                <div style={{ fontSize: '1.4rem', fontFamily: 'var(--font-heading)', color: 'var(--cyan)' }}>
                  {history.length}
                </div>
              </div>

              <div style={{ width: '1px', height: '30px', backgroundColor: 'var(--glass-border)' }} />

              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Solved Cases
                </div>
                <div style={{ fontSize: '1.4rem', fontFamily: 'var(--font-heading)', color: 'var(--emerald)' }}>
                  {history.filter(h => h.isCulpritCorrect).length}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* History List */}
        {loading ? (
          <SkeletonLoader count={3} height="160px" />
        ) : history.length === 0 ? (
          <EmptyState
            icon={<HistoryIcon size={44} color="var(--primary)" />}
            title="No Past Investigations Found"
            description="You haven't initiated any mystery investigations yet. Explore the case directory to begin your first case!"
            action={
              <Link to="/cases" className="btn btn-primary">
                Explore Cases
              </Link>
            }
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {history.map((item, index) => {
              const isCompleted = item.status === 'COMPLETED';

              return (
                <motion.div
                  key={item.investigationId}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="glass-card"
                  style={{
                    padding: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1.25rem'
                  }}
                >
                  <div className="glass-card-glow" />

                  {/* Left Column: Case Details */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    {/* Score or Status Circle */}
                    <div style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '16px',
                      backgroundColor: isCompleted
                        ? item.isCulpritCorrect ? 'rgba(52, 211, 153, 0.15)' : 'rgba(251, 113, 133, 0.15)'
                        : 'rgba(251, 191, 36, 0.15)',
                      border: `1px solid ${
                        isCompleted
                          ? item.isCulpritCorrect ? 'rgba(52, 211, 153, 0.4)' : 'rgba(251, 113, 133, 0.4)'
                          : 'rgba(251, 191, 36, 0.4)'
                      }`,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {isCompleted ? (
                        <>
                          <span style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.15rem',
                            fontWeight: 900,
                            color: item.isCulpritCorrect ? 'var(--emerald)' : 'var(--coral)',
                            lineHeight: 1
                          }}>
                            {item.score}
                          </span>
                          <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>PTS</span>
                        </>
                      ) : (
                        <RotateCcw size={22} color="var(--amber)" />
                      )}
                    </div>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                        <span style={{
                          fontSize: '0.75rem',
                          fontFamily: 'var(--font-tech)',
                          color: 'var(--cyan)',
                          fontWeight: 700
                        }}>
                          {item.caseNumber}
                        </span>
                        <span className={`badge badge-${item.difficulty.toLowerCase()}`}>
                          {item.difficulty}
                        </span>
                        {isCompleted ? (
                          item.isCulpritCorrect ? (
                            <span className="badge" style={{ background: 'rgba(52, 211, 153, 0.15)', color: 'var(--emerald)', border: '1px solid rgba(52, 211, 153, 0.3)' }}>
                              <CheckCircle2 size={12} /> CULPRIT CAUGHT
                            </span>
                          ) : (
                            <span className="badge" style={{ background: 'rgba(251, 113, 133, 0.15)', color: 'var(--coral)', border: '1px solid rgba(251, 113, 133, 0.3)' }}>
                              <XCircle size={12} /> WRONG ACCUSATION
                            </span>
                          )
                        ) : (
                          <span className="status-chip status-in-progress">IN PROGRESS</span>
                        )}
                      </div>

                      <h4 style={{ fontSize: '1.15rem', color: '#FFFFFF', marginBottom: '0.3rem' }}>
                        {item.caseTitle}
                      </h4>

                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        fontFamily: 'var(--font-tech)'
                      }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Calendar size={13} /> Started: {formatDate(item.startedAt)}
                        </span>
                        {item.completedAt && (
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                            <Clock size={13} /> Closed: {formatDate(item.completedAt)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Actions */}
                  <div>
                    {isCompleted ? (
                      <button
                        onClick={() => navigate(`/result/${item.investigationId}`)}
                        className="btn btn-secondary btn-sm"
                        style={{ borderColor: 'rgba(124, 92, 255, 0.3)' }}
                      >
                        Inspect Verdict
                        <ArrowRight size={14} />
                      </button>
                    ) : (
                      <button
                        onClick={() => navigate(`/dashboard/${item.investigationId}`)}
                        className="btn btn-accent btn-sm"
                      >
                        <RotateCcw size={14} />
                        Resume Sifting
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
