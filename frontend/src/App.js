import React, { useState } from 'react';
import axios from 'axios';
import FileUpload from './components/FileUpload';
import SummaryEditor from './components/SummaryEditor';
import EmailShare from './components/EmailShare';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [transcript, setTranscript] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateSummary = async () => {
    if (!transcript.trim()) {
      setError('Please provide a transcript');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await axios.post(`${API_URL}/api/summarize`, {
        transcript,
        custom_prompt: customPrompt
      });
      
      setSummary(response.data.summary);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate summary');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="header">
        <h1>🤖 AI Meeting Notes Summarizer</h1>
      </div>

      <FileUpload onFileLoad={setTranscript} />

      <div className="form-group">
        <label>Meeting Transcript</label>
        <textarea
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Paste your meeting transcript here..."
        />
      </div>

      <div className="form-group">
        <label>Custom Instructions (Optional)</label>
        <textarea
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
          placeholder="e.g., 'Summarize in bullet points for executives' or 'Highlight only action items'"
        />
      </div>

      <button onClick={generateSummary} disabled={loading}>
        {loading ? 'Generating...' : 'Generate Summary'}
      </button>

      {error && <div className="error">{error}</div>}

      {summary && (
        <div className="summary-section">
          <SummaryEditor summary={summary} onSummaryChange={setSummary} />
          <EmailShare summary={summary} />
        </div>
      )}
    </div>
  );
}

export default App;