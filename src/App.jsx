import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Context Providers
import { UserProvider } from './context/UserContext';
import { NoticeProvider } from './context/NoticeContext';
import { AssignmentProvider } from './context/AssignmentContext';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import FacultyLogin from './pages/FacultyLogin';
import AdminLogin from './pages/AdminLogin';

import StudentDashboard from './pages/student/StudentDashboard';
import Timetable        from './pages/student/Timetable';
import Attendance       from './pages/student/Attendance';
import Assignments      from './pages/student/Assignments';
import Notices          from './pages/student/Notices';

import FacultyDashboard from './pages/faculty/FacultyDashboard';
import AddAssignment    from './pages/faculty/AddAssignment';
import ManageNotices    from './pages/faculty/ManageNotices';

import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers    from './pages/admin/ManageUsers';

// Layout wrapper for pages that need Navbar + Sidebar
function AppLayout({ children }) {
  return (
    <>
      <Navbar />
      <div className="app-layout">
        <Sidebar />
        <div className="main-content">
          <div className="page-content">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}

export default function App() {
  return (
    // Wrap everything in context providers
    <UserProvider>
      <NoticeProvider>
        <AssignmentProvider>
          <BrowserRouter>
            <Routes>
              {/* Default route → redirect to login */}
              <Route path="/" element={<Navigate to="/login" replace />} />

              {/* Login pages — no layout */}
              <Route path="/login" element={<Login />} />
              <Route path="/faculty-login" element={<FacultyLogin />} />
              <Route path="/admin-login" element={<AdminLogin />} />

              {/* ===== STUDENT ROUTES ===== */}
              <Route
                path="/student"
                element={
                  <ProtectedRoute role="student">
                    <AppLayout><StudentDashboard /></AppLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/timetable"
                element={
                  <ProtectedRoute role="student">
                    <AppLayout><Timetable /></AppLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/attendance"
                element={
                  <ProtectedRoute role="student">
                    <AppLayout><Attendance /></AppLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/assignments"
                element={
                  <ProtectedRoute role="student">
                    <AppLayout><Assignments /></AppLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/notices"
                element={
                  <ProtectedRoute role="student">
                    <AppLayout><Notices /></AppLayout>
                  </ProtectedRoute>
                }
              />

              {/* ===== FACULTY ROUTES ===== */}
              <Route
                path="/faculty"
                element={
                  <ProtectedRoute role="faculty">
                    <AppLayout><FacultyDashboard /></AppLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/faculty/add-assignment"
                element={
                  <ProtectedRoute role="faculty">
                    <AppLayout><AddAssignment /></AppLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/faculty/notices"
                element={
                  <ProtectedRoute role="faculty">
                    <AppLayout><ManageNotices /></AppLayout>
                  </ProtectedRoute>
                }
              />

              {/* ===== ADMIN ROUTES ===== */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute role="admin">
                    <AppLayout><AdminDashboard /></AppLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute role="admin">
                    <AppLayout><ManageUsers /></AppLayout>
                  </ProtectedRoute>
                }
              />

              {/* 404 fallback */}
              <Route path="*" element={<Navigate to="/login" replace />} />

            </Routes>
          </BrowserRouter>
        </AssignmentProvider>
      </NoticeProvider>
    </UserProvider>
  );
}
