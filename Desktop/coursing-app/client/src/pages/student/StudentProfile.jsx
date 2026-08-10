import { useState } from 'react';
import './Student.css';

export default function StudentProfile() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState({
        name: user.name || '',
        email: user.email || '',
        phone: '',
        location: '',
        bio: '',
    });
    const [msg, setMsg] = useState('');

    const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

    const handleSave = (e) => {
        e.preventDefault();
        const updated = { ...user, name: form.name };
        localStorage.setItem('user', JSON.stringify(updated));
        setMsg('✅ Profile updated!');
        setIsEditing(false);
        setTimeout(() => setMsg(''), 3000);
    };

    return (
        <div className="student-page">
            <div className="sp-header">
                <div>
                    <h1>My Profile</h1>
                    <p>Manage your account details</p>
                </div>
                <button
                    className="sp-btn-primary"
                    onClick={() => setIsEditing(!isEditing)}
                >
                    {isEditing ? '❌ Cancel' : '✏️ Edit Profile'}
                </button>
            </div>

            {msg && (
                <div className="sp-msg-success">{msg}</div>
            )}

            {/* Avatar card */}
            <div className="sp-profile-card">
                <div className="sp-profile-avatar">
                    {user.name?.[0]?.toUpperCase() || '?'}
                </div>
                <div>
                    <h2>{user.name}</h2>
                    <span className="sp-role-badge">Student</span>
                    <p>{user.email}</p>
                </div>
            </div>

            {isEditing ? (
                <div className="sp-section">
                    <h2>Edit Profile</h2>
                    <form onSubmit={handleSave} className="sp-form">
                        <div className="sp-form-row">
                            <div className="sp-form-group">
                                <label>Full Name *</label>
                                <input name="name" value={form.name} onChange={handleChange} required />
                            </div>
                            <div className="sp-form-group">
                                <label>Email (read-only)</label>
                                <input name="email" value={form.email} disabled />
                            </div>
                        </div>
                        <div className="sp-form-row">
                            <div className="sp-form-group">
                                <label>Phone</label>
                                <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 00000 00000" />
                            </div>
                            <div className="sp-form-group">
                                <label>Location</label>
                                <input name="location" value={form.location} onChange={handleChange} placeholder="City, Country" />
                            </div>
                        </div>
                        <div className="sp-form-group">
                            <label>Bio</label>
                            <textarea name="bio" value={form.bio} onChange={handleChange} rows="3" placeholder="Tell us about yourself..." />
                        </div>
                        <div className="sp-form-actions">
                            <button type="submit" className="sp-btn-primary">✅ Save Changes</button>
                            <button type="button" className="sp-btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
                        </div>
                    </form>
                </div>
            ) : (
                <div className="sp-section">
                    <h2>Account Details</h2>
                    <div className="sp-info-grid">
                        <div className="sp-info-item">
                            <label>Full Name</label>
                            <p>{form.name || '—'}</p>
                        </div>
                        <div className="sp-info-item">
                            <label>Email</label>
                            <p>{form.email || '—'}</p>
                        </div>
                        <div className="sp-info-item">
                            <label>Role</label>
                            <p>Student</p>
                        </div>
                        <div className="sp-info-item">
                            <label>Phone</label>
                            <p>{form.phone || '—'}</p>
                        </div>
                        <div className="sp-info-item">
                            <label>Location</label>
                            <p>{form.location || '—'}</p>
                        </div>
                        <div className="sp-info-item">
                            <label>Member since</label>
                            <p>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</p>
                        </div>
                        {form.bio && (
                            <div className="sp-info-item" style={{ gridColumn: '1/-1' }}>
                                <label>Bio</label>
                                <p>{form.bio}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
