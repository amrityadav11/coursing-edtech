import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../styles/InstructorSidebar.css';

function InstructorSidebar() {
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <div className="instructor-sidebar">
            <div className="sidebar-header">
                <h2>Instructor Panel</h2>
            </div>

            <nav className="sidebar-menu">
                <Link
                    to="/instructor/dashboard"
                    className={`menu-item ${isActive('/instructor/dashboard') ? 'active' : ''}`}
                >
                    <span className="icon">📊</span>
                    <span>Dashboard</span>
                </Link>

                <Link
                    to="/instructor/my-courses"
                    className={`menu-item ${isActive('/instructor/my-courses') ? 'active' : ''}`}
                >
                    <span className="icon">📚</span>
                    <span>My Courses</span>
                </Link>

                <Link
                    to="/instructor/students"
                    className={`menu-item ${isActive('/instructor/students') ? 'active' : ''}`}
                >
                    <span className="icon">👥</span>
                    <span>Students</span>
                </Link>

                <Link
                    to="/instructor/analytics"
                    className={`menu-item ${isActive('/instructor/analytics') ? 'active' : ''}`}
                >
                    <span className="icon">📈</span>
                    <span>Analytics</span>
                </Link>

                <Link
                    to="/instructor/earnings"
                    className={`menu-item ${isActive('/instructor/earnings') ? 'active' : ''}`}
                >
                    <span className="icon">💰</span>
                    <span>Earnings</span>
                </Link>

                <Link
                    to="/instructor/profile"
                    className={`menu-item ${isActive('/instructor/profile') ? 'active' : ''}`}
                >
                    <span className="icon">👤</span>
                    <span>Profile</span>
                </Link>
            </nav>

            <div className="sidebar-footer">
                <button className="logout-btn" onClick={handleLogout}>
                    <span className="icon">🚪</span>
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
}

export default InstructorSidebar;
