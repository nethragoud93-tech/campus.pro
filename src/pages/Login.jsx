import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function Login() {
  const { login } = useUser();
  const navigate = useNavigate();

  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault(); // prevent page reload
    setError('');

    // Basic validation
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    // Try to log in using UserContext
    const result = login(email.trim(), password.trim(), 'student');

    if (result.success) {
      // Redirect based on role
      if (result.role === 'student') navigate('/student');
      else if (result.role === 'faculty') navigate('/faculty');
      else if (result.role === 'admin') navigate('/admin');
    } else {
      setError('Invalid email or password. Please try again.');
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        {/* Logo / Title */}
        <div className="login-logo">
          <h1>🎓 Campus Connect</h1>
          <p>Student Login</p>
        </div>



        {/* Error message */}
        {error && <div className="error-msg">{error}</div>}

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary">
            Login as Student
          </button>
        </form>

        <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px' }}>
          <p>Not a student? <Link to="/faculty-login">Teacher Login</Link> | <Link to="/admin-login">Admin Login</Link></p>
        </div>
      </div>
    </div>
  );
}
