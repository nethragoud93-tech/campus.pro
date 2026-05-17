import { createContext, useContext, useState } from 'react';
import Cookies from 'js-cookie';

// Create the context
const UserContext = createContext();



// UserProvider wraps the whole app to share user info
export function UserProvider({ children }) {
  // Try to load user from cookie on first render
  const savedUser = Cookies.get('campus_user')
    ? JSON.parse(Cookies.get('campus_user'))
    : null;

  const [user, setUser] = useState(savedUser);

  // Login function — accepts any credentials
  function login(email, password, requestedRole) {
    // If no role is requested, infer from email or default to student
    let role = requestedRole || 'student';
    if (!requestedRole) {
      if (email.toLowerCase().includes('admin')) {
        role = 'admin';
      } else if (email.toLowerCase().includes('faculty')) {
        role = 'faculty';
      }
    }

    const mockUser = {
      email,
      password,
      role,
      name: email.split('@')[0] || 'User'
    };

    // Save user info to a cookie (expires in 1 day)
    Cookies.set('campus_user', JSON.stringify(mockUser), { expires: 1 });
    setUser(mockUser);
    return { success: true, role: mockUser.role };
  }

  // Logout function — remove cookie and clear state
  function logout() {
    Cookies.remove('campus_user');
    setUser(null);
  }

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

// Custom hook so any component can use: const { user, login, logout } = useUser();
export function useUser() {
  return useContext(UserContext);
}
