import { useUser } from '../../context/UserContext';
import { useNotices } from '../../context/NoticeContext';
import { useAssignments } from '../../context/AssignmentContext';
import { Link } from 'react-router-dom';

// Static timetable preview data
const todayClasses = [
  { time: '9:00 AM',  subject: 'Mathematics',     room: 'A101' },
  { time: '10:00 AM', subject: 'Physics',          room: 'B203' },
  { time: '11:00 AM', subject: 'Data Structures',  room: 'Lab-1' },
  { time: '2:00 PM',  subject: 'English',          room: 'C105' },
];

export default function StudentDashboard() {
  const { user } = useUser();
  const { notices } = useNotices();
  const { assignments } = useAssignments();

  const pendingCount = assignments.filter((a) => a.status === 'Pending').length;

  return (
    <div>
      {/* Welcome Header */}
      <div className="dashboard-header">
        <h2>Welcome back, {user?.name}! 👋</h2>
        <p>Here's your academic overview for today.</p>
      </div>

      {/* Summary Cards */}
      <div className="cards-grid">
        <div className="card card-blue">
          <div className="card-icon">📊</div>
          <div className="card-value">78%</div>
          <div className="card-label">Overall Attendance</div>
        </div>
        <div className="card card-green">
          <div className="card-icon">📝</div>
          <div className="card-value">{pendingCount}</div>
          <div className="card-label">Pending Assignments</div>
        </div>
        <div className="card card-orange">
          <div className="card-icon">📅</div>
          <div className="card-value">4</div>
          <div className="card-label">Classes Today</div>
        </div>
        <div className="card card-purple">
          <div className="card-icon">📢</div>
          <div className="card-value">{notices.length}</div>
          <div className="card-label">New Notices</div>
        </div>
      </div>

      {/* Timetable Preview */}
      <div className="section-card">
        <h3>📅 Today's Timetable</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Subject</th>
                <th>Room</th>
              </tr>
            </thead>
            <tbody>
              {todayClasses.map((cls, index) => (
                <tr key={index}>
                  <td className="timetable-period">{cls.time}</td>
                  <td>{cls.subject}</td>
                  <td>{cls.room}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: '12px' }}>
          <Link to="/student/timetable" className="badge badge-blue">
            View Full Timetable →
          </Link>
        </div>
      </div>

      {/* Latest Notices */}
      <div className="section-card">
        <h3>📢 Latest Notices</h3>
        {notices.length === 0 ? (
          <p style={{ color: '#718096', fontSize: '14px' }}>No notices available.</p>
        ) : (
          <div className="notice-list">
            {notices.slice(0, 3).map((notice) => (
              <div key={notice.id} className="notice-card">
                <div className="notice-title">{notice.title}</div>
                <div className="notice-body">{notice.message}</div>
                <div className="notice-date">
                  {notice.date || 'Recently posted'}
                </div>
              </div>
            ))}
          </div>
        )}
        <div style={{ marginTop: '12px' }}>
          <Link to="/student/notices" className="badge badge-blue">
            View All Notices →
          </Link>
        </div>
      </div>
    </div>
  );
}
