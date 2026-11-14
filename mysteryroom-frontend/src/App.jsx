import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Navbar } from './components/Navbar';

// Pages
import { Landing } from './pages/Landing';
import { Cases } from './pages/Cases';
import { Dashboard } from './pages/Dashboard';
import { Accusation } from './pages/Accusation';
import { Result } from './pages/Result';
import { History } from './pages/History';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />

          <main style={{ flexGrow: 1 }}>
            <Routes>
              {/* Public Landing & Authentication */}
              <Route path="/" element={<Landing />} />

              {/* Protected Investigation Flow */}
              <Route
                path="/cases"
                element={
                  <ProtectedRoute>
                    <Cases />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/:id"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/investigation/:id/accuse"
                element={
                  <ProtectedRoute>
                    <Accusation />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/result/:id"
                element={
                  <ProtectedRoute>
                    <Result />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/history"
                element={
                  <ProtectedRoute>
                    <History />
                  </ProtectedRoute>
                }
              />

              {/* Catch-all redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Toast Notification Container */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: 'rgba(25, 23, 48, 0.9)',
                backdropFilter: 'blur(16px)',
                color: '#F8FAFC',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '12px',
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), 0 0 15px rgba(124, 92, 255, 0.25)',
              },
              success: {
                iconTheme: {
                  primary: '#34D399',
                  secondary: '#0F0C29',
                },
              },
              error: {
                iconTheme: {
                  primary: '#FB7185',
                  secondary: '#0F0C29',
                },
              },
            }}
          />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
