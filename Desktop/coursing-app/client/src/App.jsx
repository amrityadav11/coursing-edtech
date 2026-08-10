import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

// Public
import PublicNav from './components/PublicNav';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import About from './pages/About';
import Contact from './pages/Contact';

// Student
import StudentLayout from './components/StudentLayout';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentMyCourses from './pages/student/StudentMyCourses';
import StudentProfile from './pages/student/StudentProfile';

// Instructor
import InstructorLayout from './components/InstructorLayout';
import InsDashboard from './pages/instructor/Dashboard';
import InsMyCourses from './pages/instructor/MyCourses';
import InsStudents from './pages/instructor/Students';
import InsAnalytics from './pages/instructor/Analytics';
import InsEarnings from './pages/instructor/Earnings';
import InsProfile from './pages/instructor/Profile';

// Admin
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminInstructors from './pages/admin/AdminInstructors';
import AdminInstructorRequests from './pages/admin/AdminInstructorRequests';
import AdminCourses from './pages/admin/AdminCourses';
import AdminCreateCourse from './pages/admin/AdminCreateCourse';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminRevenue from './pages/admin/AdminRevenue';
import AdminActivityLogs from './pages/admin/AdminActivityLogs';
import AdminProfile from './pages/admin/AdminProfile';

import './App.css';
import './styles/animations.css';

// Helper: get user from localStorage synchronously
const getStoredUser = () => {
    try {
        const token = localStorage.getItem('token');
        const data = localStorage.getItem('user');
        if (token && data) return JSON.parse(data);
    } catch { /* ignore */ }
    return null;
};

import useScrollReveal from './hooks/useScrollReveal';

function AppInner() {
    // Initialize directly from localStorage — no flash/delay
    const [user, setUser] = useState(() => getStoredUser());
    const [modal, setModal] = useState(null);
    const location = useLocation();

    // Scroll-reveal on every route change
    useScrollReveal(); const handleAuthSuccess = (u) => { setUser(u); setModal(null); };
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    const isAuthenticated = !!user;
    const isInstructor = user?.role === 'instructor';
    const isAdmin = user?.role === 'admin';
    const isStudent = isAuthenticated && !isInstructor && !isAdmin;

    const isDashboard = location.pathname.startsWith('/instructor') ||
        location.pathname.startsWith('/admin') ||
        location.pathname.startsWith('/student');

    const ins = (C) => <InstructorLayout><C /></InstructorLayout>;
    const admin = (C) => <AdminLayout><C /></AdminLayout>;
    const student = (C) => <StudentLayout user={user} onLogout={handleLogout}><C /></StudentLayout>;

    return (
        <>
            {/* ── Navbar ── */}
            {!isAuthenticated && (
                <PublicNav
                    onLoginClick={() => setModal('login')}
                    onSignupClick={() => setModal('signup')}
                />
            )}

            {/* ── Auth Modal ── */}
            {modal && (
                <AuthModal
                    mode={modal}
                    onClose={() => setModal(null)}
                    onSuccess={handleAuthSuccess}
                />
            )}

            {/* ── Routes + Footer ── */}
            <>
                <Routes>
                    {/* Always public */}
                    <Route path="/" element={<Home onAuthSuccess={handleAuthSuccess} />} />
                    <Route path="/courses" element={<Courses onAuthSuccess={handleAuthSuccess} />} />
                    <Route path="/courses/:id" element={<CourseDetail onAuthSuccess={handleAuthSuccess} />} />
                    <Route path="/about" element={<About onAuthSuccess={handleAuthSuccess} />} />
                    <Route path="/contact" element={<Contact onAuthSuccess={handleAuthSuccess} />} />

                    {/* ── Student ── */}
                    <Route path="/student/dashboard"
                        element={isStudent ? student(StudentDashboard) : <Navigate to="/" replace />} />
                    <Route path="/student/my-courses"
                        element={isStudent ? student(StudentMyCourses) : <Navigate to="/" replace />} />
                    <Route path="/student/profile"
                        element={isStudent ? student(StudentProfile) : <Navigate to="/" replace />} />

                    {/* ── Instructor ── */}
                    <Route path="/instructor/dashboard" element={isInstructor ? ins(InsDashboard) : <Navigate to="/" replace />} />
                    <Route path="/instructor/my-courses" element={isInstructor ? ins(InsMyCourses) : <Navigate to="/" replace />} />
                    <Route path="/instructor/students" element={isInstructor ? ins(InsStudents) : <Navigate to="/" replace />} />
                    <Route path="/instructor/analytics" element={isInstructor ? ins(InsAnalytics) : <Navigate to="/" replace />} />
                    <Route path="/instructor/earnings" element={isInstructor ? ins(InsEarnings) : <Navigate to="/" replace />} />
                    <Route path="/instructor/profile" element={isInstructor ? ins(InsProfile) : <Navigate to="/" replace />} />

                    {/* ── Admin ── */}
                    <Route path="/admin/dashboard" element={isAdmin ? admin(AdminDashboard) : <Navigate to="/" replace />} />
                    <Route path="/admin/users" element={isAdmin ? admin(AdminUsers) : <Navigate to="/" replace />} />
                    <Route path="/admin/instructors" element={isAdmin ? admin(AdminInstructors) : <Navigate to="/" replace />} />
                    <Route path="/admin/instructor-requests" element={isAdmin ? admin(AdminInstructorRequests) : <Navigate to="/" replace />} />
                    <Route path="/admin/courses" element={isAdmin ? admin(AdminCourses) : <Navigate to="/" replace />} />
                    <Route path="/admin/create-course" element={isAdmin ? admin(AdminCreateCourse) : <Navigate to="/" replace />} />
                    <Route path="/admin/analytics" element={isAdmin ? admin(AdminAnalytics) : <Navigate to="/" replace />} />
                    <Route path="/admin/revenue" element={isAdmin ? admin(AdminRevenue) : <Navigate to="/" replace />} />
                    <Route path="/admin/activity-logs" element={isAdmin ? admin(AdminActivityLogs) : <Navigate to="/" replace />} />
                    <Route path="/admin/profile" element={isAdmin ? admin(AdminProfile) : <Navigate to="/" replace />} />

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
                {!isDashboard && <Footer />}
            </>
        </>
    );
}

export default function App() {
    return (
        <Router>
            <AppInner />
        </Router>
    );
}
