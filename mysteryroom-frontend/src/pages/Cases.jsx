import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { casesApi } from '../api/casesApi';
import { investigationsApi } from '../api/investigationsApi';
import { CaseCard } from '../components/CaseCard';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { EmptyState } from '../components/EmptyState';
import { useAuth } from '../context/AuthContext';
import { FolderGit2, Shield, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

export const Cases = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCases = async () => {
    setLoading(true);
    try {
      const data = await casesApi.getAllCases();
      setCases(data);
    } catch (err) {
      toast.error('Failed to load mystery cases.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCases();
  }, []);

  const handleStartOrResume = async (caseId) => {
    try {
      const dashboardData = await investigationsApi.startOrResume(caseId);
      navigate(`/dashboard/${dashboardData.id}`);
    } catch (err) {
      const msg = err.response?.data?.message || 'Could not start investigation';
      toast.error(msg);
    }
  };

  const handleViewResult = (investigationId) => {
    if (investigationId) {
      navigate(`/result/${investigationId}`);
    } else {
      navigate('/history');
    }
  };

  return (
    <div style={{ padding: '2.5rem 0', minHeight: '85vh' }}>
      <div className="container">
        {/* Header Banner */}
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
            CENTRAL CRIMINAL INVESTIGATION DOSSIER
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
                Open Case Files
              </h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                Welcome, Detective <strong style={{ color: 'var(--text-main)' }}>{user?.username}</strong>. Choose an open mystery to initiate forensic investigation.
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
                  Available Cases
                </div>
                <div style={{ fontSize: '1.4rem', fontFamily: 'var(--font-heading)', color: 'var(--cyan)' }}>
                  {cases.length}
                </div>
              </div>

              <div style={{ width: '1px', height: '30px', backgroundColor: 'var(--glass-border)' }} />

              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Active Sleuth
                </div>
                <div style={{ fontSize: '1.4rem', fontFamily: 'var(--font-heading)', color: 'var(--primary)' }}>
                  {cases.filter(c => c.playerStatus === 'IN_PROGRESS').length}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Case List Grid */}
        {loading ? (
          <SkeletonLoader count={3} height="260px" />
        ) : cases.length === 0 ? (
          <EmptyState
            title="No Active Cases Available"
            description="The crime board is currently clear. Contact the department administrator to deploy case files."
          />
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '1.75rem'
          }}>
            {cases.map((c) => (
              <CaseCard
                key={c.id}
                mysteryCase={c}
                onStartOrResume={handleStartOrResume}
                onViewResult={handleViewResult}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
