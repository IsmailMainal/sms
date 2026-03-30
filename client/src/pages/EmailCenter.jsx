import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Mail, Send, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';

function EmailCenter() {
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSend = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });

    try {
      const res = await axios.post('/api/v1/email/send', { to, subject, message });
      setStatus({ type: 'success', text: `Email sent! ID: ${res.data.messageId}` });
      setTo('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setStatus({ type: 'error', text: err.response?.data?.message || 'Failed to send email' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card" style={{ maxWidth: '600px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
        <button onClick={() => navigate('/dashboard')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
          <ArrowLeft size={24} />
        </button>
        <h1 style={{ margin: 0 }}>Email Communication Center</h1>
      </div>

      <p className="subtitle">Send transactional or manual emails via SMTP</p>

      <form onSubmit={handleSend}>
        <div className="input-group">
          <label><Mail size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> Recipient Email</label>
          <input
            type="email"
            placeholder="user@example.com"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label>Subject</label>
          <input
            type="text"
            placeholder="Important Update"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label>Message Content (HTML Supported)</label>
          <textarea
            rows="6"
            placeholder="Type your message here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{
              width: '100%',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--glass-border)',
              borderRadius: '12px',
              padding: '1rem',
              color: 'white',
              fontSize: '1rem',
              resize: 'none',
              outline: 'none'
            }}
            required
          />
        </div>

        {status.text && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '1rem',
            borderRadius: '12px',
            marginBottom: '1rem',
            fontSize: '0.9rem',
            background: status.type === 'success' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            color: status.type === 'success' ? '#22c55e' : '#ef4444'
          }}>
            {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
            {status.text}
          </div>
        )}

        <button type="submit" className="primary-btn" disabled={loading}>
          {loading ? <><span className="loading-spinner"></span> Sending...</> : <><Send size={18} style={{ verticalAlign: 'middle', marginRight: '8px' }} /> Send Email</>}
        </button>
      </form>
    </div>
  );
}

export default EmailCenter;
