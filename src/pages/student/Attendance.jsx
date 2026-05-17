import { useState, useEffect } from 'react';
import Loader from '../../components/Loader';
import { getAttendance } from '../../utils/api';

// Fallback data if API isn't set up
const FALLBACK_ATTENDANCE = [
  { subject: 'Mathematics',    attended: 22, total: 26 },
  { subject: 'Physics',        attended: 18, total: 24 },
  { subject: 'Data Structures',attended: 20, total: 22 },
  { subject: 'English',        attended: 12, total: 20 },
  { subject: 'DBMS',           attended: 19, total: 22 },
  { subject: 'Chemistry',      attended: 15, total: 18 },
];

export default function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading]       = useState(true);

  useEffect(() => {
    async function fetchAttendance() {
      try {
        const data = await getAttendance();
        if (Array.isArray(data) && data.length > 0) {
          setAttendance(data);
        } else {
          setAttendance(FALLBACK_ATTENDANCE);
        }
      } catch {
        setAttendance(FALLBACK_ATTENDANCE);
      } finally {
        setLoading(false);
      }
    }

    fetchAttendance();
  }, []);

  if (loading) return <Loader text="Loading attendance..." />;

  // Calculate overall percentage
  const totalAttended = attendance.reduce((sum, a) => sum + Number(a.attended), 0);
  const totalClasses  = attendance.reduce((sum, a) => sum + Number(a.total), 0);
  const overallPct    = totalClasses > 0
    ? Math.round((totalAttended / totalClasses) * 100)
    : 0;

  return (
    <div>
      <div className="page-header">
        <h2>📊 My Attendance</h2>
      </div>

      {/* Overall summary card */}
      <div className="section-card" style={{ marginBottom: '24px' }}>
        <h3>Overall Attendance</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div
            className={overallPct >= 75 ? 'att-high' : 'att-low'}
            style={{ fontSize: '48px', fontWeight: 800 }}
          >
            {overallPct}%
          </div>
          <div>
            <p style={{ fontSize: '14px', color: '#4a5568' }}>
              Attended <strong>{totalAttended}</strong> out of <strong>{totalClasses}</strong> classes
            </p>
            {overallPct < 75 ? (
              <span className="badge badge-red" style={{ marginTop: '8px' }}>
                ⚠️ Below minimum 75%
              </span>
            ) : (
              <span className="badge badge-green" style={{ marginTop: '8px' }}>
                ✅ Good Attendance
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Subject-wise attendance cards */}
      <h3 style={{ marginBottom: '16px', color: '#1e3a5f', fontWeight: 700 }}>
        Subject-wise Breakdown
      </h3>
      <div className="attendance-grid">
        {attendance.map((item, index) => {
          const pct   = Math.round((Number(item.attended) / Number(item.total)) * 100);
          const isHigh = pct >= 75;

          return (
            <div key={index} className="attendance-card">
              <div className="attendance-subject">{item.subject}</div>
              <div className={`attendance-percentage ${isHigh ? 'att-high' : 'att-low'}`}>
                {pct}%
              </div>
              <p style={{ fontSize: '12px', color: '#718096' }}>
                {item.attended} / {item.total} classes
              </p>
              {/* Visual progress bar */}
              <div className="attendance-bar">
                <div
                  className={`attendance-fill ${isHigh ? 'fill-high' : 'fill-low'}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              {/* Badge */}
              <div style={{ marginTop: '10px' }}>
                {isHigh ? (
                  <span className="badge badge-green">✅ Good</span>
                ) : (
                  <span className="badge badge-red">⚠️ Low</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
