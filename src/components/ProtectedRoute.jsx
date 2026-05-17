import { Navigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

/**
 * ProtectedRoute component
 * - If no user is logged in → redirect to /login
 * - If user role doesn't match the required role → redirect to /login
 * - If all checks pass → show the page (children)
 */
export default function ProtectedRoute({ children, role }) {
  const { user } = useUser();

  // No token / not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Wrong role
  if (role && user.role !== role) {
    return <Navigate to="/login" replace />;
  }

  // All good — show the page
  return children;
}
