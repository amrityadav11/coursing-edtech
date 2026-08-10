import { useState, useEffect } from 'react';
import { courseAPI } from '../../services/api';
import '../../styles/InstructorPages.css';

export default function Profile() {
    const [userData, setUserData] = useState(null);
    const [courses, setCourses] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState({
        name: '', email: '', bio: '', specialization: '',
        experience: '', phone: '', website: '', location: ''
    });
    const [msg, setMsg] = useState('');

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        setUserData(user);
        setForm(prev => ({
            ...prev,
            name: user.name || '',
            email: user.email || '',
        }));
        courseAPI.getMy()
            .then(res => setCourses(res.data))
            .catch(console.error);
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = (e) => {
        e.preventDefault();
        const updated = { ...userData, name: form.name };
        localStorage.setItem('user', JSON.stringify(updated));
        setUserData(updated);
        setMsg('✅ Profile updated!');
        setIsEditing(false);
        setTimeout(() => setMsg(''), 3000);
    };

    if (!userData) return <div className="instructor-page"><p>Loading...</p></div>;

    const published = courses.filter(c => c.status === 'Published').length;
    const underReview = courses.filter(c => c.status === 'Under Review').length;

    return (
        <div className="instructor-page">
            <div className="page-header">
                <h1>Profile</h1>
                <button className="btn-primary" style={{ background: '#3498db', color: 'white', padding: '10px 20px', border: 'none', borderRadius: 6, cursor: 'pointer', fontWeight: 600 }}
                    onClick={() => setIsEditing(!isEditing)}>
                    {isEditing ? '❌ Cancel' : '✏️ Edit Profile'}
                </button>
            </div>

            {msg && (
                <div style={{ background: '#d4edda', color: '#155724', padding: '12px 18px', borderRadius: 8, marginBottom: 20, fontWeight: 600 }}>
                    {msg}
                </div>
            )}

            {/* Profile Card */}
            <div style={{ background: 'white', borderRadius: 10, padding: 28, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 24, boxShadow: '0 2px 10px rgba(0,0,0,0.07)' }}>
                <div style={{ width: 90, height: 90, borderRadius: '50%', background: 'linear-gradient(135deg,#667eea,#764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, flexShrink: 0 }}>
                    👨‍🏫
                </div>
                <div>
                    <h2 style={{ margin: '0 0 4px', fontSize: 24, color: '#2c3e50' }}>{userData.name}</h2>
                    <span style={{ display: 'inline-block', background: '#3498db', color: 'white', padding: '3px 12px', borderRadius: 12, fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
                        Instructor
                    </span>
                    <p style={{ margin: 0, fontSize: 14, color: '#7f8c8d' }}>{userData.email}</p>
                </div>
            </div>

            {isEditing ? (
                <div className="profile-form">
                    <form onSubmit={handleSave}>
                        <div className="section">
                            <h2>Edit Profile</h2>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Full Name *</label>
                                    <input name="name" value={form.name} onChange={handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Email (read-only)</label>
                                    <input name="email" value={form.email} disabled />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Phone</label>
                                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
                                </div>
                                <div className="form-group">
                                    <label>Location</label>
                                    <input name="location" value={form.location} onChange={handleChange} placeholder="City, Country" />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Specialization</label>
                                    <input name="specialization" value={form.specialization} onChange={handleChange} placeholder="e.g. Web Development" />
                                </div>
                                <div className="form-group">
                                    <label>Experience</label>
                                    <input name="experience" value={form.experience} onChange={handleChange} placeholder="e.g. 5+ years" />
                                </div>
                            </div>
                            <div className="form-group full-width">
                                <label>Website</label>
                                <input name="website" value={form.website} onChange={handleChange} placeholder="https://yourwebsite.com" />
                            </div>
                            <div className="form-group full-width">
                                <label>Bio</label>
                                <textarea name="bio" value={form.bio} onChange={handleChange} rows="3" placeholder="Tell students about yourself..." />
                            </div>
                        </div>
                        <div className="form-actions">
                            <button type="submit" className="btn-success">✅ Save Changes</button>
                            <button type="button" className="btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
                        </div>
                    </form>
                </div>
            ) : (
                <>
                    {/* Info Grid */}
                    <div className="section">
                        <h2>Account Details</h2>
                        <div className="info-grid">
                            <div className="info-item"><label>Full Name</label><p>{userData.name}</p></div>
                            <div className="info-item"><label>Email</label><p>{userData.email}</p></div>
                            <div className="info-item"><label>Role</label><p>Instructor</p></div>
                            <div className="info-item"><label>Phone</label><p>{form.phone || '—'}</p></div>
                            <div className="info-item"><label>Location</label><p>{form.location || '—'}</p></div>
                            <div className="info-item"><label>Specialization</label><p>{form.specialization || '—'}</p></div>
                            <div className="info-item"><label>Experience</label><p>{form.experience || '—'}</p></div>
                            <div className="info-item"><label>Website</label><p>{form.website || '—'}</p></div>
                            {form.bio && <div className="info-item full-width"><label>Bio</label><p>{form.bio}</p></div>}
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="section">
                        <h2>Course Statistics</h2>
                        <div className="stats-grid">
                            <div className="stat-card" style={{ borderTopColor: '#3498db' }}>
                                <div className="stat-icon" style={{ color: '#3498db' }}>📚</div>
                                <div className="stat-content"><h3>{courses.length}</h3><p>Total Courses</p></div>
                            </div>
                            <div className="stat-card" style={{ borderTopColor: '#27ae60' }}>
                                <div className="stat-icon" style={{ color: '#27ae60' }}>🌐</div>
                                <div className="stat-content"><h3>{published}</h3><p>Published</p></div>
                            </div>
                            <div className="stat-card" style={{ borderTopColor: '#f39c12' }}>
                                <div className="stat-icon" style={{ color: '#f39c12' }}>⏳</div>
                                <div className="stat-content"><h3>{underReview}</h3><p>Under Review</p></div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
