import { useUser } from '../../context/UserContext';
import { useNotices } from '../../context/NoticeContext';
import { useAssignments } from '../../context/AssignmentContext';
import { Link } from 'react-router-dom';

export default function FacultyDashboard() {
  const { user } = useUser();
  const { notices } = useNotices();
  const { assignments } = useAssignments();

  return (
    <div>
      <div className="dashboard-header">
        <h2>Welcome, {user?.name}! 👋</h2>
        <p>Manage your classes and notices from here.</p>
      </div>

      {/* Summary Cards */}
      <div className="cards-grid">
        <div className="card card-blue">
          <div className="card-icon">📝</div>
          <div className="card-value">{assignments.length}</div>
          <div className="card-label">Posted Assignments</div>
        </div>
        <div className="card card-purple">
          <div className="card-icon">📢</div>
          <div className="card-value">{notices.length}</div>
          <div className="card-label">Active Notices</div>
        </div>
        <div className="card card-green">
          <div className="card-icon">🎓</div>
          <div className="card-value">120</div>
          <div className="card-label">My Students</div>
        </div>
        <div className="card card-orange">
          <div className="card-icon">📚</div>
          <div className="card-value">4</div>
          <div className="card-label">Subjects Teaching</div>
        </div>
      </div>

      {/* Recent Assignments */}
      <div className="section-card">
        <h3>📝 Recent Assignments</h3>
        {assignments.slice(0, 5).length === 0 ? (
          <p style={{ color: '#718096', fontSize: '14px' }}>No assignments posted yet.</p>
        ) : (
          <div className="assignment-list">
            {assignments.slice(0, 5).map((a) => (
              <div key={a.id} className="assignment-card">
                <div className="assignment-info">
                  <h4>{a.title}</h4>
                  <p>📚 {a.subject} &nbsp;|&nbsp; ⏰ Due: {a.dueDate}</p>
                </div>
                <span className="badge badge-blue">Posted</span>
              </div>
            ))}
          </div>
        )}
        <div style={{ marginTop: '12px' }}>
          <Link to="/faculty/add-assignment" className="badge badge-blue">
            + Add New Assignment →
          </Link>
        </div>
      </div>

      {/* Recent Notices */}
      <div className="section-card">
        <h3>📢 Recent Notices</h3>
        {notices.slice(0, 3).length === 0 ? (
          <p style={{ color: '#718096', fontSize: '14px' }}>No notices posted yet.</p>
        ) : (
          <div className="notice-list">
            {notices.slice(0, 3).map((n) => (
              <div key={n.id} className="notice-card">
                <div className="notice-title">{n.title}</div>
                <div className="notice-body">{n.message}</div>
              </div>
            ))}
          </div>
        )}
        <div style={{ marginTop: '12px' }}>
          <Link to="/faculty/notices" className="badge badge-blue">
            Manage Notices →
          </Link>
        </div>
      </div>
    </div>
  );
}
