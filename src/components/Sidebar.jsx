import { NavLink } from 'react-router-dom';
import { useUser } from '../context/UserContext';

// Sidebar navigation links based on role
const studentLinks = [
  { to: '/student',             label: 'Dashboard',   icon: '🏠' },
  { to: '/student/timetable',   label: 'Timetable',   icon: '📅' },
  { to: '/student/attendance',  label: 'Attendance',  icon: '📊' },
  { to: '/student/assignments', label: 'Assignments', icon: '📝' },
  { to: '/student/notices',     label: 'Notices',     icon: '📢' },
];

const facultyLinks = [
  { to: '/faculty',               label: 'Dashboard',       icon: '🏠' },
  { to: '/faculty/add-assignment', label: 'Add Assignment',  icon: '➕' },
  { to: '/faculty/notices',        label: 'Manage Notices',  icon: '📢' },
];

const adminLinks = [
  { to: '/admin',        label: 'Dashboard',    icon: '🏠' },
  { to: '/admin/users',  label: 'Manage Users', icon: '👥' },
];

export default function Sidebar() {
  const { user } = useUser();

  // Pick the right links for the logged-in role
  let links = [];
  if (user?.role === 'student') links = studentLinks;
  if (user?.role === 'faculty') links = facultyLinks;
  if (user?.role === 'admin')   links = adminLinks;

  return (
    <aside className="sidebar">
      <p className="sidebar-title">Navigation</p>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to.split('/').length === 2} /* exact match for dashboard */
            className={({ isActive }) =>
              'sidebar-link' + (isActive ? ' active' : '')
            }
          >
            <span className="sidebar-icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
