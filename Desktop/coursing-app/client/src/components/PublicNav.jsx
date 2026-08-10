import { Link, useLocation } from 'react-router-dom';
import '../styles/PublicNav.css';

function PublicNav({ onLoginClick, onSignupClick }) {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    return (
        <nav className="public-nav">
            <div className="public-nav-container">
                <Link to="/" className="public-nav-logo">Coursing</Link>

                <ul className="public-nav-links">
                    <li><Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link></li>
                    <li><Link to="/courses" className={isActive('/courses') ? 'active' : ''}>Courses</Link></li>
                    <li><Link to="/about" className={isActive('/about') ? 'active' : ''}>About Us</Link></li>
                    <li><Link to="/contact" className={isActive('/contact') ? 'active' : ''}>Contact</Link></li>
                </ul>

                <div className="public-nav-auth">
                    <button className="btn-login" onClick={onLoginClick}>Login</button>
                    <button className="btn-signup" onClick={onSignupClick}>Sign Up Free</button>
                </div>
            </div>
        </nav>
    );
}

export default PublicNav;
