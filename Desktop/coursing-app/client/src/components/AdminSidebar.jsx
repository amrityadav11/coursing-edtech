import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../styles/AdminSidebar.css';

const menuItems = [
    { path: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/admin/users', icon: '👥', label: 'Users' },
    { path: '/admin/instructors', icon: '🎓', label: 'Instructors' },
    { path: '/admin/instructor-requests', icon: '📋', label: 'Instructor Requests' },
    { path: '/admin/courses', icon: '📚', label: 'Courses' },
    { path: '/admin/create-course', icon: '➕', label: 'Create Course' },
    { path: '/admin/analytics', icon: '📈', label: 'Analytics' },
    { path: '/admin/revenue', icon: '💰', label: 'Revenue' },
    { path: '/admin/activity-logs', icon: '🗒️', label: 'Activity Logs' },
    { path: '/admin/profile', icon: '👤', label: 'Profile' },
];

function AdminSidebar() {
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/';
    };

    return (
        <div className="admin-sidebar">
            <div className="sidebar-brand">
                <span className="brand-icon">⚙️</span>
                <h2>Admin Panel</h2>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
                    >
                        <span className="link-icon">{item.icon}</span>
                        <span className="link-label">{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="sidebar-bottom">
                <button className="logout-btn" onClick={handleLogout}>
                    <span>🚪</span> Logout
                </button>
            </div>
        </div>
    );
}

export default AdminSidebar;
