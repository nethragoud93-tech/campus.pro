import { useState, useEffect } from 'react';
import { getUsers, createUser, updateUser, deleteUser } from '../../utils/api';
import Loader from '../../components/Loader';

// Fallback user data
const FALLBACK_USERS = [
  { id: '1', name: 'Rahul Sharma',  username: 'student1', role: 'student', email: 'rahul@college.edu' },
  { id: '2', name: 'Priya Patel',   username: 'student2', role: 'student', email: 'priya@college.edu' },
  { id: '3', name: 'Dr. Priya Nair',username: 'faculty1', role: 'faculty', email: 'priya.nair@college.edu' },
  { id: '4', name: 'Prof. Mehta',   username: 'faculty2', role: 'faculty', email: 'mehta@college.edu' },
  { id: '5', name: 'Admin Kumar',   username: 'admin1',   role: 'admin',   email: 'admin@college.edu' },
];

// Empty form state
const emptyForm = { name: '', username: '', role: 'student', email: '' };

export default function ManageUsers() {
  const [users, setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser]   = useState(null);  // null = adding new
  const [form, setForm]           = useState(emptyForm);
  const [saving, setSaving]       = useState(false);
  const [error, setError]         = useState('');
  const [success, setSuccess]     = useState('');

  // Load users on mount
  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      const data = await getUsers();
      setUsers(Array.isArray(data) && data.length > 0 ? data : FALLBACK_USERS);
    } catch {
      setUsers(FALLBACK_USERS);
    } finally {
      setLoading(false);
    }
  }

  // Open modal for adding a new user
  function openAddModal() {
    setEditUser(null);
    setForm(emptyForm);
    setError('');
    setShowModal(true);
  }

  // Open modal for editing an existing user
  function openEditModal(user) {
    setEditUser(user);
    setForm({ name: user.name, username: user.username, role: user.role, email: user.email || '' });
    setError('');
    setShowModal(true);
  }

  // Handle form field changes
  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  // Handle form submit (add or edit)
  async function handleSave(e) {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.username.trim()) {
      setError('Name and Username are required.');
      return;
    }

    setSaving(true);
    try {
      if (editUser) {
        // Try API update, fall back to local update
        let updated;
        try {
          updated = await updateUser(editUser.id, form);
        } catch {
          updated = { ...form }; // use form data directly if API fails
        }
        setUsers((prev) =>
          prev.map((u) => (u.id === editUser.id ? { ...u, ...updated } : u))
        );
        setSuccess('User updated successfully!');
      } else {
        // Try API create, fall back to local create
        let created;
        try {
          created = await createUser(form);
        } catch {
          created = { ...form, id: String(Date.now()) }; // generate local id
        }
        setUsers((prev) => [...prev, created]);
        setSuccess('User added successfully!');
      }
      setShowModal(false);
    } catch (err) {
      // Only show error if something truly unexpected happened
      setError('Something went wrong. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  // Handle delete — always removes from local state even if API fails
  async function handleDelete(id) {
    if (!window.confirm('Delete this user? This cannot be undone.')) return;
    // Remove from UI immediately
    setUsers((prev) => prev.filter((u) => u.id !== id));
    // Best-effort API call (silent fail is fine for demo)
    try {
      await deleteUser(id);
    } catch {
      // API unavailable — local removal already done above
    }
  }

  if (loading) return <Loader text="Loading users..." />;

  return (
    <div>
      <div className="page-header">
        <h2>👥 Manage Users</h2>
        <button className="btn-primary" onClick={openAddModal}>
          + Add User
        </button>
      </div>

      {success && (
        <div className="success-msg" style={{ marginBottom: '16px' }}>{success}</div>
      )}

      {/* Users Table */}
      <div className="section-card">
        <h3>All Users ({users.length})</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* Render rows using map() */}
              {users.map((u, index) => (
                <tr key={u.id}>
                  <td>{index + 1}</td>
                  <td><strong>{u.name}</strong></td>
                  <td>{u.username}</td>
                  <td>{u.email || '—'}</td>
                  <td>
                    {/* Conditional badge based on role */}
                    {u.role === 'admin' && <span className="badge badge-red">Admin</span>}
                    {u.role === 'faculty' && <span className="badge badge-blue">Faculty</span>}
                    {u.role === 'student' && <span className="badge badge-green">Student</span>}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button className="btn-edit" onClick={() => openEditModal(u)}>
                        ✏️ Edit
                      </button>
                      <button className="btn-delete" onClick={() => handleDelete(u.id)}>
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>{editUser ? '✏️ Edit User' : '➕ Add New User'}</h3>

            {error && <div className="error-msg">{error}</div>}

            <form onSubmit={handleSave}>
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  name="name"
                  type="text"
                  placeholder="Enter full name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Username *</label>
                <input
                  name="username"
                  type="text"
                  placeholder="Enter username"
                  value={form.username}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  name="email"
                  type="email"
                  placeholder="Enter email"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Role</label>
                <select name="role" value={form.role} onChange={handleChange}>
                  <option value="student">Student</option>
                  <option value="faculty">Faculty</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div className="modal-actions">
                <button type="submit" className="btn-success" disabled={saving}>
                  {saving ? 'Saving...' : editUser ? 'Save Changes' : 'Add User'}
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
