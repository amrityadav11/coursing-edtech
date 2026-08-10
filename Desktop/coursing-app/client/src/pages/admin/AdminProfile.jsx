import { useState, useEffect } from 'react';
import '../../styles/AdminPages.css';

export default function AdminProfile() {
    const [editing, setEditing] = useState(false);
    const [user, setUser] = useState(null);
    const [form, setForm] = useState({
        name: '', email: '', phone: '', location: '',
        bio: '', currentPassword: '', newPassword: '', confirmPassword: ''
    });
    const [msg, setMsg] = useState('');

    useEffect(() => {
        const u = localStorage.getItem('user');
        if (u) {
            const parsed = JSON.parse(u);
            setUser(parsed);
            setForm(prev => ({
                ...prev,
                name: parsed.name || '',
                email: parsed.email || '',
                phone: '+1 (800) 000-0000',
                location: 'Platform HQ',
                bio: 'Platform Administrator with full access to all features.',
            }));
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = (e) => {
        e.preventDefault();
        if (form.newPassword && form.newPassword !== form.confirmPassword) {
            setMsg('❌ New passwords do not match.');
            return;
        }
        // Persist name update
        const updated = { ...user, name: form.name };
        localStorage.setItem('user', JSON.stringify(updated));
        setUser(updated);
        setMsg('✅ Profile updated successfully!');
        setEditing(false);
        setTimeout(() => setMsg(''), 3000);
    };

    if (!user) return <div className="admin-page"><p>Loading...</p></div>;

    return (
        <div className="admin-page">
            <div className="page-header">
                <div>
                    <h1>Profile</h1>
                    <p>Manage your admin account details</p>
                </div>
                <button className="btn-primary" onClick={() => setEditing(!editing)}>
                    {editing ? '❌ Cancel' : '✏️ Edit Profile'}
                </button>
            </div>

            {msg && (
                <div style={{
                    background: msg.startsWith('✅') ? '#d4edda' : '#f8d7da',
                    color: msg.startsWith('✅') ? '#155724' : '#721c24',
                    padding: '12px 18px', borderRadius: 8, marginBottom: 20,
                    fontWeight: 600, fontSize: 14
                }}>
                    {msg}
                </div>
            )}

            {/* Profile Card */}
            <div className="profile-card">
                <div className="avatar">⚙️</div>
                <div className="profile-info">
                    <h2>{user.name}</h2>
                    <span className="role-badge">Administrator</span>
                    <p>{user.email}</p>
                    <p style={{ marginTop: 4, fontSize: 13, color: '#aaa' }}>
                        Member since January 2024
                    </p>
                </div>
            </div>

            {editing ? (
                <form onSubmit={handleSave}>
                    <div className="form-section">
                        <h2>Personal Information</h2>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>Full Name *</label>
                                <input name="name" value={form.name} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Email (read-only)</label>
                                <input name="email" value={form.email} disabled />
                            </div>
                            <div className="form-group">
                                <label>Phone</label>
                                <input name="phone" value={form.phone} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label>Location</label>
                                <input name="location" value={form.location} onChange={handleChange} />
                            </div>
                            <div className="form-group full">
                                <label>Bio</label>
                                <textarea name="bio" value={form.bio} onChange={handleChange} rows="3" />
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h2>Change Password</h2>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>Current Password</label>
                                <input type="password" name="currentPassword" value={form.currentPassword} onChange={handleChange} placeholder="••••••••" />
                            </div>
                            <div className="form-group">
                                <label>New Password</label>
                                <input type="password" name="newPassword" value={form.newPassword} onChange={handleChange} placeholder="••••••••" />
                            </div>
                            <div className="form-group">
                                <label>Confirm New Password</label>
                                <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="••••••••" />
                            </div>
                        </div>
                        <div className="form-actions">
                            <button type="submit" className="btn-primary">✅ Save Changes</button>
                            <button type="button" className="btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
                        </div>
                    </div>
                </form>
            ) : (
                <>
                    <div className="section">
                        <div className="section-header"><h2>Personal Information</h2></div>
                        <div className="info-grid">
                            <div className="info-item"><label>Full Name</label><p>{form.name}</p></div>
                            <div className="info-item"><label>Email</label><p>{form.email}</p></div>
                            <div className="info-item"><label>Phone</label><p>{form.phone}</p></div>
                            <div className="info-item"><label>Location</label><p>{form.location}</p></div>
                            <div className="info-item" style={{ gridColumn: '1/-1' }}><label>Bio</label><p>{form.bio}</p></div>
                        </div>
                    </div>

                    <div className="section">
                        <div className="section-header"><h2>Admin Permissions</h2></div>
                        <div className="info-grid">
                            {['Manage Users', 'Manage Instructors', 'Review Courses', 'Publish Courses', 'View Revenue', 'View Analytics', 'Manage Activity Logs', 'Create Courses'].map(perm => (
                                <div key={perm} className="info-item" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <span style={{ color: '#27ae60', fontSize: 18 }}>✅</span>
                                    <p style={{ margin: 0 }}>{perm}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
