import { useState, useEffect } from 'react';
import { courseAPI } from '../services/api';
import AuthModal from '../components/AuthModal';
import './Pages.css';

export default function Courses({ onAuthSuccess }) {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [modal, setModal] = useState(null);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');

    const isLoggedIn = !!localStorage.getItem('token');

    useEffect(() => {
        courseAPI.getPublic()
            .then(res => setCourses(res.data))
            .catch(() => setError('Failed to load courses. Please check if the server is running.'))
            .finally(() => setLoading(false));
    }, []);

    const categories = ['All', ...new Set(courses.map(c => c.category))];

    const filtered = courses.filter(c => {
        const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
            c.instructorName.toLowerCase().includes(search.toLowerCase());
        const matchCat = category === 'All' || c.category === category;
        return matchSearch && matchCat;
    });

    const handleEnroll = () => {
        if (!isLoggedIn) setModal('signup');
        // If logged in, handle enrollment (future feature)
    };

    return (
        <div className="page-container">
            <div style={{ textAlign: 'center', marginBottom: 36 }}>
                <h1 style={{ fontSize: 36, color: '#2c3e50', marginBottom: 10 }}>Explore Courses</h1>
                <p className="section-subtitle">Learn from expert instructors — browse all published courses</p>
            </div>

            {/* Search + Filter */}
            <div style={{ display: 'flex', gap: 14, marginBottom: 28, flexWrap: 'wrap', alignItems: 'center' }}>
                <input
                    type="text"
                    placeholder="Search courses or instructors..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    style={{ flex: 1, minWidth: 220, padding: '10px 14px', border: '1.5px solid #dde2e8', borderRadius: 7, fontSize: 14 }}
                />
                <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    style={{ padding: '10px 14px', border: '1.5px solid #dde2e8', borderRadius: 7, fontSize: 14, background: '#fff' }}
                >
                    {categories.map(c => <option key={c}>{c}</option>)}
                </select>
            </div>

            {loading && (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: '#7f8c8d', fontSize: 16 }}>
                    Loading courses...
                </div>
            )}

            {error && (
                <div style={{ textAlign: 'center', padding: '40px 20px', color: '#e74c3c', background: '#fdf0f0', borderRadius: 10 }}>
                    {error}
                </div>
            )}

            {!loading && !error && filtered.length === 0 && (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: '#7f8c8d' }}>
                    {courses.length === 0
                        ? <p style={{ fontSize: 18 }}>No courses published yet. Check back soon!</p>
                        : <p style={{ fontSize: 18 }}>No courses match your search.</p>
                    }
                </div>
            )}

            {!loading && filtered.length > 0 && (
                <>
                    <p style={{ color: '#7f8c8d', fontSize: 14, marginBottom: 20 }}>
                        {filtered.length} course{filtered.length !== 1 ? 's' : ''} found
                    </p>
                    <div className="courses-grid">
                        {filtered.map(course => (
                            <div key={course._id} className="course-card" style={{ display: 'flex', flexDirection: 'column' }}>
                                {course.thumbnail ? (
                                    <img
                                        src={course.thumbnail}
                                        alt={course.title}
                                        style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: '6px 6px 0 0' }}
                                        onError={e => { e.target.style.display = 'none'; }}
                                    />
                                ) : (
                                    <div style={{ height: 120, background: 'linear-gradient(135deg,#667eea,#764ba2)', borderRadius: '6px 6px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>
                                        📚
                                    </div>
                                )}
                                <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 8 }}>
                                        <h3 style={{ margin: 0, fontSize: 16, color: '#2c3e50', lineHeight: 1.3 }}>{course.title}</h3>
                                        <span style={{ background: '#e2d9f3', color: '#4a235a', padding: '3px 8px', borderRadius: 10, fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                                            {course.level}
                                        </span>
                                    </div>
                                    <p style={{ color: '#7f8c8d', fontSize: 13, lineHeight: 1.5, marginBottom: 10, flex: 1 }}>
                                        {course.description?.slice(0, 90)}{course.description?.length > 90 ? '...' : ''}
                                    </p>
                                    <div style={{ fontSize: 13, color: '#555', marginBottom: 4 }}>
                                        👨‍🏫 <strong>{course.instructorName}</strong>
                                    </div>
                                    <div style={{ fontSize: 13, color: '#555', marginBottom: 4 }}>
                                        🏷️ {course.category}
                                        {course.duration > 0 && <span style={{ marginLeft: 10 }}>⏱ {course.duration}h</span>}
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
                                        <span style={{ fontSize: 24, fontWeight: 800, color: '#27ae60' }}>
                                            {course.price === 0 ? 'Free' : `$${course.price}`}
                                        </span>
                                        <button
                                            className="enroll-btn"
                                            onClick={handleEnroll}
                                        >
                                            {isLoggedIn ? 'Enroll Now' : 'Login to Enroll'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {/* Bottom CTA for guests */}
            {!isLoggedIn && !loading && courses.length > 0 && (
                <div style={{ textAlign: 'center', marginTop: 50, padding: '40px 20px', background: 'linear-gradient(135deg,#667eea,#764ba2)', borderRadius: 12 }}>
                    <h2 style={{ color: '#fff', margin: '0 0 10px' }}>Ready to start learning?</h2>
                    <p style={{ color: 'rgba(255,255,255,0.85)', margin: '0 0 22px' }}>Create a free account to enroll in any course.</p>
                    <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <button onClick={() => setModal('signup')} style={{ padding: '12px 32px', background: '#fff', color: '#667eea', border: 'none', borderRadius: 7, fontWeight: 700, fontSize: 15, cursor: 'pointer' }}>
                            Sign Up Free
                        </button>
                        <button onClick={() => setModal('login')} style={{ padding: '12px 32px', background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.6)', borderRadius: 7, fontWeight: 700, fontSize: 15, cursor: 'pointer' }}>
                            Login
                        </button>
                    </div>
                </div>
            )}

            {modal && (
                <AuthModal
                    mode={modal}
                    onClose={() => setModal(null)}
                    onSuccess={onAuthSuccess}
                    redirectTo="/courses"
                />
            )}
        </div>
    );
}
