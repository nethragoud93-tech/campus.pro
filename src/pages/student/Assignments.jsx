import { useState } from 'react';
import { useAssignments } from '../../context/AssignmentContext';

export default function Assignments() {
  const { assignments } = useAssignments();
  const [filter, setFilter]           = useState('All'); // All / Pending / Submitted

  // Filter assignments using .filter()
  const filtered = assignments.filter((a) => {
    if (filter === 'All') return true;
    return a.status === filter;
  });

  return (
    <div>
      <div className="page-header">
        <h2>📝 My Assignments</h2>
        {/* Filter buttons */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {['All', 'Pending', 'Submitted'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={filter === f ? 'btn-primary btn-sm' : 'btn-secondary btn-sm'}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Render assignment cards using map() */}
      {filtered.length === 0 ? (
        <div className="section-card">
          <p style={{ color: '#718096', fontSize: '14px' }}>
            No {filter.toLowerCase()} assignments found.
          </p>
        </div>
      ) : (
        <div className="assignment-list">
          {filtered.map((assignment) => (
            <div key={assignment.id} className="assignment-card">
              <div className="assignment-info">
                <h4>{assignment.title}</h4>
                <p>
                  📚 {assignment.subject} &nbsp;|&nbsp; ⏰ Due: {assignment.dueDate}
                </p>
              </div>
              {/* Conditional rendering based on status */}
              {assignment.status === 'Submitted' ? (
                <span className="badge badge-green">✅ Submitted</span>
              ) : (
                <span className="badge badge-yellow">⏳ Pending</span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Summary */}
      <div style={{ marginTop: '20px', fontSize: '13px', color: '#718096' }}>
        Showing <strong>{filtered.length}</strong> of <strong>{assignments.length}</strong> assignments
      </div>
    </div>
  );
}
