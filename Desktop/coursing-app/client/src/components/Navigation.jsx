import { Link, useLocation } from 'react-router-dom';
import '../styles/Navigation.css';

function Navigation({ onLogout }) {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        if (onLogout) onLogout();
        window.location.href = '/';
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo">Coursing</Link>
                <ul className="nav-menu">
                    <li className="nav-item">
                        <Link to="/student/dashboard" className={`nav-link ${isActive('/student/dashboard') ? 'nav-link-active' : ''}`}>My Dashboard</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/" className={`nav-link ${isActive('/') ? 'nav-link-active' : ''}`}>Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/courses" className={`nav-link ${isActive('/courses') ? 'nav-link-active' : ''}`}>Courses</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/about" className={`nav-link ${isActive('/about') ? 'nav-link-active' : ''}`}>About</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'nav-link-active' : ''}`}>Contact</Link>
                    </li>
                </ul>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <span style={{ color: '#bdc3c7', fontSize: 14 }}>👤 {user.name || 'Student'}</span>
                    <button onClick={handleLogout} className="logout-btn">Logout</button>
                </div>
            </div>
        </nav>
    );
}

export default Navigation;
