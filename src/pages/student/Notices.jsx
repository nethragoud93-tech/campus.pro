import { useState, useEffect } from 'react';
import Loader from '../../components/Loader';
import { getNotices } from '../../utils/api';

export default function Notices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch notices and auto-refresh every 30 seconds
  useEffect(() => {
    fetchNotices();

    // Auto refresh every 30 seconds using setInterval
    const interval = setInterval(() => {
      fetchNotices();
    }, 30000);

    // Cleanup: clear interval when component unmounts
    return () => clearInterval(interval);
  }, []);

  async function fetchNotices() {
    try {
      const data = await getNotices();
      if (Array.isArray(data) && data.length > 0) {
        setNotices(data.reverse()); // latest first
      } else {
        // Fallback notices
        setNotices([
          { id: 1, title: 'Mid-Semester Exam Schedule', message: 'Mid-semester exams will be held from June 1st to June 10th. Check the exam timetable on the notice board.', date: '2026-05-10' },
          { id: 2, title: 'Annual Sports Day',          message: 'Annual sports day will be held on May 25th. Students interested in participating must register by May 20th.', date: '2026-05-09' },
          { id: 3, title: 'Library Timing Change',      message: 'The library will remain closed on Sundays from this month. New timings: Mon-Sat 8am to 8pm.', date: '2026-05-08' },
          { id: 4, title: 'Fee Payment Reminder',       message: 'Last date for fee payment is May 30th. Students who have not paid are requested to do so immediately.', date: '2026-05-07' },
        ]);
      }
    } catch {
      setNotices([
        { id: 1, title: 'Mid-Semester Exam Schedule', message: 'Mid-semester exams will be held from June 1st to June 10th. Check the exam timetable on the notice board.', date: '2026-05-10' },
        { id: 2, title: 'Annual Sports Day',          message: 'Annual sports day will be held on May 25th. Students interested in participating must register by May 20th.', date: '2026-05-09' },
      ]);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <Loader text="Loading notices..." />;

  return (
    <div>
      <div className="page-header">
        <h2>📢 Notice Board</h2>
        <span className="badge badge-blue">Auto-refreshes every 30s</span>
      </div>

      {notices.length === 0 ? (
        <div className="section-card">
          <p style={{ color: '#718096', fontSize: '14px' }}>No notices at the moment.</p>
        </div>
      ) : (
        <div className="notice-list">
          {/* Render all notices using map() */}
          {notices.map((notice) => (
            <div key={notice.id} className="notice-card">
              <div className="notice-title">{notice.title}</div>
              <div className="notice-body">{notice.message}</div>
              <div className="notice-footer">
                <span className="notice-date">📅 {notice.date || 'N/A'}</span>
                <span className="badge badge-purple" style={{ background: '#f3e8ff', color: '#6b21a8' }}>
                  Notice
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
