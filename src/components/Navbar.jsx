import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, logout } = useUser();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="navbar">
      <div className="navbar-brand">
        Campus <span>Connect</span>
      </div>

      <div className="navbar-right">
        {user && (
          <>
            <span className="navbar-user">
              👤 {user.name} ({user.role})
            </span>
            <button className="btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}
