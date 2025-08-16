import React, { useState } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const EmailShare = ({ summary }) => {
  const [recipients, setRecipients] = useState('');
  const [subject, setSubject] = useState('Meeting Summary');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const sendEmail = async () => {
    if (!recipients.trim() || !summary.trim()) {
      setError('Recipients and summary are required');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const recipientsList = recipients.split(',').map(email => email.trim());
      
      const response = await axios.post(`${API_URL}/api/send-email`, {
        recipients: recipientsList,
        subject,
        summary
      });

      setMessage(response.data.message);
      setRecipients('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to send email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="email-section">
      <h3>📧 Share Summary via Email</h3>
      
      <div className="form-group">
        <label>Recipients (comma-separated)</label>
        <input
          type="text"
          value={recipients}
          onChange={(e) => setRecipients(e.target.value)}
          placeholder="john@company.com, jane@company.com"
        />
      </div>

      <div className="form-group">
        <label>Subject</label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
      </div>

      <button onClick={sendEmail} disabled={loading}>
        {loading ? 'Sending...' : 'Send Email'}
      </button>

      {message && <div className="success">{message}</div>}
      {error && <div className="error">{error}</div>}
    </div>
  );
};

export default EmailShare;