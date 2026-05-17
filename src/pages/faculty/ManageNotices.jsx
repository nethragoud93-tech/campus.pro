import { useState, useEffect } from 'react';
import { useNotices } from '../../context/NoticeContext';
import { createNotice, deleteNotice, getNotices } from '../../utils/api';
import Loader from '../../components/Loader';

export default function ManageNotices() {
  const { notices, addNotice, removeNotice, refreshNotices } = useNotices();
  const [loading, setLoading] = useState(false);

  // Add-notice form state
  const [title,   setTitle]   = useState('');
  const [message, setMessage] = useState('');
  const [error,   setError]   = useState('');
  const [success, setSuccess] = useState('');

  // Handle posting a new notice
  async function handleAddNotice(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!title.trim() || !message.trim()) {
      setError('Please fill in both title and message.');
      return;
    }

    setLoading(true);
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const noticeData = {
      title: title.trim(),
      message: message.trim(),
      date: today,
    };

    try {
      // Try saving to MockAPI
      const savedNotice = await createNotice(noticeData);
      addNotice(savedNotice); // update context so students see it too
    } catch {
      // API unavailable — add locally with a temporary id
      addNotice({ ...noticeData, id: String(Date.now()) });
    }

    // Always show success and reset form
    setSuccess('Notice posted successfully! ✅');
    setTitle('');
    setMessage('');
    setLoading(false);
  }

  // Handle deleting a notice — removes from context immediately, API is best-effort
  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this notice?')) return;
    removeNotice(id); // remove from context right away (instant UI update)
    try {
      await deleteNotice(id); // best-effort API call
    } catch {
      // API unavailable — local removal already done above
    }
  }

  return (
    <div>
      <div className="page-header">
        <h2>📢 Manage Notices</h2>
      </div>

      {/* Add Notice Form */}
      <div className="form-card" style={{ marginBottom: '28px' }}>
        <h3 style={{ marginBottom: '16px', color: '#1e3a5f' }}>Post a New Notice</h3>

        {success && <div className="success-msg">{success}</div>}
        {error   && <div className="error-msg">{error}</div>}

        <form onSubmit={handleAddNotice}>
          <div className="form-group">
            <label htmlFor="noticeTitle">Notice Title *</label>
            <input
              id="noticeTitle"
              type="text"
              placeholder="e.g. Exam Schedule Update"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="noticeMessage">Message *</label>
            <textarea
              id="noticeMessage"
              placeholder="Write notice content here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{ minHeight: '100px' }}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Posting...' : '📢 Post Notice'}
            </button>
          </div>
        </form>
      </div>

      {/* List of existing notices */}
      <div className="section-card">
        <h3>All Notices ({notices.length})</h3>
        {notices.length === 0 ? (
          <p style={{ color: '#718096', fontSize: '14px' }}>
            No notices yet. Post one above!
          </p>
        ) : (
          <div className="notice-list">
            {/* Render notices with map() */}
            {notices.map((notice) => (
              <div key={notice.id} className="notice-card">
                <div className="notice-title">{notice.title}</div>
                <div className="notice-body">{notice.message}</div>
                <div className="notice-footer">
                  <span className="notice-date">📅 {notice.date || 'N/A'}</span>
                  {/* Delete button — instant UI update */}
                  <button
                    className="btn-delete btn-sm"
                    onClick={() => handleDelete(notice.id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
