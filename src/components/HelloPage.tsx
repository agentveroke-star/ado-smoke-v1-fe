import React from 'react';
import { useHello } from '../hooks/useHello';
import './HelloPage.css';

const HelloPage: React.FC = () => {
  const { data, loading, error, lastUpdated, refresh } = useHello(true);

  const handleRefresh = () => {
    refresh();
  };

  const formatTime = (date: Date | null): string => {
    if (!date) return 'Never';
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatDate = (date: Date | null): string => {
    if (!date) return '';
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="hello-page">
      <header className="header">
        <div className="container">
          <h1 className="title">ADO Smoke Test</h1>
          <p className="subtitle">Pipeline Verification Application</p>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <div className="card">
            <div className="card-header">
              <h2>Backend API Status</h2>
              <div className="status-indicator">
                <div className={`status-dot ${loading ? 'loading' : error ? 'error' : 'success'}`} />
                <span className="status-text">
                  {loading ? 'Connecting...' : error ? 'Connection Failed' : 'Connected'}
                </span>
              </div>
            </div>

            <div className="card-content">
              {loading && (
                <div className="loading-state">
                  <div className="spinner" />
                  <p>Fetching data from backend...</p>
                </div>
              )}

              {error && (
                <div className="error-state">
                  <div className="error-icon">⚠️</div>
                  <div className="error-details">
                    <h3>Error: Unable to connect to backend</h3>
                    <p>{error.message}</p>
                    {error.status && <p className="error-status">Status Code: {error.status}</p>}
                    <button className="retry-button" onClick={handleRefresh}>
                      Retry Connection
                    </button>
                  </div>
                </div>
              )}

              {data && !loading && !error && (
                <div className="success-state">
                  <div className="success-icon">✅</div>
                  <div className="message-display">
                    <div className="message-row">
                      <span className="label">Message:</span>
                      <span className="value message-value">{data.message}</span>
                    </div>
                    <div className="message-row">
                      <span className="label">Service:</span>
                      <span className="value service-value">{data.service}</span>
                    </div>
                    <div className="message-row">
                      <span className="label">Last Updated:</span>
                      <span className="value time-value">{formatTime(lastUpdated)}</span>
                    </div>
                    <div className="message-row">
                      <span className="label">Date:</span>
                      <span className="value date-value">{formatDate(lastUpdated)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="card-footer">
              <div className="footer-info">
                <p className="info-text">
                  Backend running on: <code>http://localhost:3001</code>
                </p>
                <p className="info-text">
                  This application verifies the full development pipeline by fetching data from the backend API.
                </p>
              </div>
              <div className="footer-actions">
                <button 
                  className="refresh-button" 
                  onClick={handleRefresh}
                  disabled={loading}
                >
                  {loading ? 'Refreshing...' : 'Refresh Data'}
                </button>
                <div className="auto-refresh">
                  <span className="auto-refresh-text">Auto-refresh: Every 30 seconds</span>
                </div>
              </div>
            </div>
          </div>

          <div className="instructions">
            <h3>Development Pipeline Status</h3>
            <div className="pipeline-steps">
              <div className={`pipeline-step ${data ? 'completed' : 'pending'}`}>
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4>Backend API</h4>
                  <p>GET /api/hello endpoint</p>
                </div>
              </div>
              <div className={`pipeline-step ${data ? 'completed' : 'pending'}`}>
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4>Frontend Integration</h4>
                  <p>React + TypeScript + Vite</p>
                </div>
              </div>
              <div className={`pipeline-step ${data ? 'completed' : 'pending'}`}>
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4>API Communication</h4>
                  <p>CORS configured and working</p>
                </div>
              </div>
              <div className={`pipeline-step ${data ? 'completed' : 'pending'}`}>
                <div className="step-number">4</div>
                <div className="step-content">
                  <h4>Pipeline Verification</h4>
                  <p>End-to-end working</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>ADO Smoke Test v1.0 • {new Date().getFullYear()}</p>
          <p className="footer-note">
            This is a pipeline verification tool to confirm the full development workflow is functional.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HelloPage;
