import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { authAPI } from '../services/api';
import '../styles/AuthModal.css';

function AuthModal({ mode: initialMode = 'login', onClose, onSuccess, redirectTo }) {
    const [mode, setMode] = useState(initialMode);
    const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'student' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            let response;
            if (mode === 'login') {
                response = await authAPI.login({ email: form.email, password: form.password });
            } else {
                if (form.password !== form.confirmPassword) {
                    setError('Passwords do not match');
                    setLoading(false);
                    return;
                }
                if (form.password.length < 6) {
                    setError('Password must be at least 6 characters');
                    setLoading(false);
                    return;
                }
                const { confirmPassword, ...signupData } = form;
                response = await authAPI.signup(signupData);
            }

            const { token, user } = response.data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));

            if (onSuccess) onSuccess(user);
            onClose();

            // Redirect based on role
            setTimeout(() => {
                if (user.role === 'instructor') {
                    navigate('/instructor/dashboard');
                } else if (user.role === 'admin') {
                    navigate('/admin/dashboard');
                } else {
                    // Student: stay on current page (public pages also work for students)
                    navigate(redirectTo || location.pathname || '/courses');
                }
            }, 50);

        } catch (err) {
            setError(err.response?.data?.message || (mode === 'login' ? 'Login failed.' : 'Signup failed.'));
        } finally {
            setLoading(false);
        }
    };

    const switchMode = (m) => {
        setMode(m);
        setError('');
        setForm({ name: '', email: '', password: '', confirmPassword: '', role: 'student' });
    };

    return (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="modal-box">
                {/* Close */}
                <button className="modal-close" onClick={onClose}>✕</button>

                {/* Tabs */}
                <div className="modal-tabs">
                    <button className={mode === 'login' ? 'active' : ''} onClick={() => switchMode('login')}>Login</button>
                    <button className={mode === 'signup' ? 'active' : ''} onClick={() => switchMode('signup')}>Sign Up</button>
                </div>

                <div className="modal-header">
                    <h2>{mode === 'login' ? 'Welcome Back!' : 'Create Account'}</h2>
                    <p>{mode === 'login' ? 'Login to access your courses' : 'Join thousands of learners today'}</p>
                </div>

                {error && <div className="modal-error">{error}</div>}

                <form onSubmit={handleSubmit} className="modal-form">
                    {mode === 'signup' && (
                        <div className="modal-field">
                            <label>Full Name</label>
                            <input name="name" value={form.name} onChange={handleChange} placeholder="John Doe" required />
                        </div>
                    )}
                    <div className="modal-field">
                        <label>Email Address</label>
                        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
                    </div>
                    {mode === 'signup' && (
                        <div className="modal-field">
                            <label>I want to</label>
                            <select name="role" value={form.role} onChange={handleChange}>
                                <option value="student">Learn (Student)</option>
                                <option value="instructor">Teach (Instructor)</option>
                            </select>
                        </div>
                    )}
                    <div className="modal-field">
                        <label>Password</label>
                        <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••" required />
                    </div>
                    {mode === 'signup' && (
                        <div className="modal-field">
                            <label>Confirm Password</label>
                            <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="••••••••" required />
                        </div>
                    )}
                    <button type="submit" className="modal-submit" disabled={loading}>
                        {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}
                    </button>
                </form>

                <p className="modal-footer">
                    {mode === 'login'
                        ? <>Don't have an account? <button onClick={() => switchMode('signup')}>Sign up free</button></>
                        : <>Already have an account? <button onClick={() => switchMode('login')}>Login</button></>
                    }
                </p>
            </div>
        </div>
    );
}

export default AuthModal;
