import { Link, useLocation } from 'react-router-dom';
import './StudentLayout.css';

const menuItems = [
    { path: '/student/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/student/my-courses', icon: '📚', label: 'My Courses' },
    { path: '/courses', icon: '🔍', label: 'Browse Courses' },
    { path: '/student/profile', icon: '👤', label: 'Profile' },
];

export default function StudentLayout({ children, user, onLogout }) {
    const location = useLocation();
    const u = user || JSON.parse(localStorage.getItem('user') || '{}');

    return (
        <div className="sl-layout">
            {/* Sidebar */}
            <aside className="sl-sidebar">
                <div className="sl-brand">
                    <span className="sl-brand-icon">🎓</span>
                    <h2>Coursing</h2>
                </div>

                {/* User info */}
                <div className="sl-user">
                    <div className="sl-avatar">{u.name?.[0]?.toUpperCase() || '?'}</div>
                    <div className="sl-user-info">
                        <strong>{u.name || 'Student'}</strong>
                        <span>Student</span>
                    </div>
                </div>

                <nav className="sl-nav">
                    {menuItems.map(item => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`sl-link ${location.pathname === item.path ? 'active' : ''}`}
                        >
                            <span className="sl-icon">{item.icon}</span>
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="sl-bottom">
                    <Link to="/" className="sl-link">
                        <span className="sl-icon">🏠</span>
                        <span>Home</span>
                    </Link>
                    <button className="sl-logout" onClick={onLogout}>
                        <span className="sl-icon">🚪</span>
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main content */}
            <main className="sl-main">
                {children}
            </main>
        </div>
    );
}
