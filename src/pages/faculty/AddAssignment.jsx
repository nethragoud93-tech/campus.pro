import { useState } from 'react';
import { createAssignment } from '../../utils/api';
import { useAssignments } from '../../context/AssignmentContext';

// Local list so assignments still appear in the session even if API is unavailable
let localAssignments = [];

export default function AddAssignment() {
  const { addAssignment } = useAssignments();
  // Form state using useState
  const [title,       setTitle]       = useState('');
  const [subject,     setSubject]     = useState('');
  const [dueDate,     setDueDate]     = useState('');
  const [description, setDescription] = useState('');
  const [loading,     setLoading]     = useState(false);
  const [success,     setSuccess]     = useState('');
  const [error,       setError]       = useState('');

  // Keep a list of assignments posted this session so the user can see them
  const [posted, setPosted] = useState(localAssignments);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Basic validation
    if (!title.trim() || !subject.trim() || !dueDate) {
      setError('Please fill in all required fields (Title, Subject, Due Date).');
      return;
    }

    setLoading(true);

    const newAssignment = {
      id: Date.now(),               // temporary local id
      title: title.trim(),
      subject: subject.trim(),
      dueDate,
      description: description.trim(),
      status: 'Pending',
      postedBy: 'faculty1',
    };

    try {
      // Try to save to MockAPI
      const saved = await createAssignment(newAssignment);
      // Use API-returned object if available, else use local one
      const finalAssignment = saved && saved.id ? saved : newAssignment;
      localAssignments = [finalAssignment, ...localAssignments];
      setPosted([finalAssignment, ...posted]);
      addAssignment(finalAssignment);
      setSuccess(`✅ Assignment "${title}" posted successfully!`);
    } catch (err) {
      // API unavailable — save locally so the demo still works
      console.warn('MockAPI unavailable, saving locally:', err.message);
      localAssignments = [newAssignment, ...localAssignments];
      setPosted([newAssignment, ...posted]);
      addAssignment(newAssignment);
      setSuccess(`✅ Assignment "${title}" posted successfully! (saved locally)`);
    } finally {
      setLoading(false);
      // Reset form
      setTitle('');
      setSubject('');
      setDueDate('');
      setDescription('');
    }
  }

  function handleReset() {
    setTitle('');
    setSubject('');
    setDueDate('');
    setDescription('');
    setError('');
    setSuccess('');
  }

  return (
    <div>
      <div className="page-header">
        <h2>➕ Add Assignment</h2>
      </div>

      <div className="form-card">
        {/* Show success / error messages */}
        {success && <div className="success-msg">{success}</div>}
        {error   && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          {/* Assignment Title */}
          <div className="form-group">
            <label htmlFor="title">Assignment Title *</label>
            <input
              id="title"
              type="text"
              placeholder="e.g. Integration Problems - Chapter 5"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Subject */}
          <div className="form-group">
            <label htmlFor="subject">Subject *</label>
            <select
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              <option value="">-- Select Subject --</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Data Structures">Data Structures</option>
              <option value="DBMS">DBMS</option>
              <option value="Operating Systems">Operating Systems</option>
              <option value="English">English</option>
            </select>
          </div>

          {/* Due Date */}
          <div className="form-group">
            <label htmlFor="dueDate">Due Date *</label>
            <input
              id="dueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">Description (optional)</label>
            <textarea
              id="description"
              placeholder="Write assignment instructions here..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Buttons */}
          <div className="form-actions">
            <button
              type="submit"
              className="btn-success"
              disabled={loading}
            >
              {loading ? 'Posting...' : '📤 Post Assignment'}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* Show assignments posted this session */}
      {posted.length > 0 && (
        <div className="section-card" style={{ marginTop: '28px' }}>
          <h3>📋 Posted This Session ({posted.length})</h3>
          <div className="assignment-list">
            {posted.map((a) => (
              <div key={a.id} className="assignment-card">
                <div className="assignment-info">
                  <h4>{a.title}</h4>
                  <p>📚 {a.subject} &nbsp;|&nbsp; ⏰ Due: {a.dueDate}</p>
                  {a.description && (
                    <p style={{ fontSize: '12px', color: '#718096', marginTop: '4px' }}>
                      {a.description}
                    </p>
                  )}
                </div>
                <span className="badge badge-blue">Posted</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
