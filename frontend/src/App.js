import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import SEODashboard from './components/SEODashboard';
import PreviewCards from './components/PreviewCards';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

function App() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);

  const normalizeUrl = (inputUrl) => {
    let normalized = inputUrl.trim();

    // Add https:// if no protocol is specified
    if (!normalized.match(/^https?:\/\//i)) {
      normalized = 'https://' + normalized;
    }

    return normalized;
  };

  const handleAnalyze = async () => {
    if (!url) return;

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const normalizedUrl = normalizeUrl(url);
      const response = await axios.post(`${API_URL}/api/analyze`, { url: normalizedUrl });
      setResults(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to analyze URL. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAnalyze();
    }
  };

  return (
    <div className="app">
      <header className="header">
        <span className="logo">🔍</span>
        <h1 className="app-title">SEO Peek</h1>
      </header>

      <div className="url-input-container">
        <div className="url-input-wrapper">
          <input
            type="text"
            className="url-input"
            placeholder="github.com or https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading}
          />
          <button
            className="peek-button"
            onClick={handleAnalyze}
            disabled={loading || !url}
          >
            {loading ? 'Analyzing...' : 'Peek'}
          </button>
        </div>
      </div>

      {loading && (
        <div className="loading">
          <p>Analyzing website...</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          <strong>Error:</strong> {error}
        </div>
      )}

      {results && (
        <div className="results-container">
          <div className="score-section">
            <div className="score-label">SEO Score</div>
            <div className="score-display">
              {results.score}
              <span className="score-separator"> / </span>
              100
            </div>
          </div>

          <div className="content-grid">
            <SEODashboard tagStatuses={results.tagStatuses} />
            <PreviewCards
              seoData={results.seoData}
              url={results.url}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
