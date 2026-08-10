import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { paymentAPI, courseAPI } from '../../services/api';
import './Student.css';

export default function StudentDashboard() {
    const [enrollments, setEnrollments] = useState([]);
    const [allCourses, setAllCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        Promise.all([
            paymentAPI.myEnrollments(),
            courseAPI.getPublic(),
        ])
            .then(([enrollRes, courseRes]) => {
                setEnrollments(enrollRes.data);
                setAllCourses(courseRes.data);
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const totalEnrolled = enrollments.length;
    const completed = enrollments.filter(e => e.progress === 100).length;
    const inProgress = enrollments.filter(e => e.progress > 0 && e.progress < 100).length;
    const notStarted = enrollments.filter(e => e.progress === 0).length;

    const stats = [
        { icon: '📚', label: 'Enrolled', value: totalEnrolled, color: '#3498db' },
        { icon: '✅', label: 'Completed', value: completed, color: '#27ae60' },
        { icon: '📖', label: 'In Progress', value: inProgress, color: '#f39c12' },
        { icon: '🚀', label: 'Not Started', value: notStarted, color: '#9b59b6' },
    ];

    // Courses not yet enrolled in (recommended)
    const enrolledIds = new Set(enrollments.map(e => e.course?._id));
    const recommended = allCourses.filter(c => !enrolledIds.has(c._id)).slice(0, 4);

    return (
        <div className="student-page">
            {/* ── Header ── */}
            <div className="sp-header">
                <div>
                    <h1>Welcome back, {user.name || 'Student'}! 👋</h1>
                    <p>Pick up where you left off and keep learning.</p>
                </div>
                <Link to="/courses" className="sp-btn-primary">+ Browse Courses</Link>
            </div>

            {/* ── Stats ── */}
            <div className="sp-stats">
                {stats.map((s, i) => (
                    <div key={i} className="sp-stat-card" style={{ borderLeftColor: s.color }}>
                        <span className="sp-stat-icon">{s.icon}</span>
                        <div>
                            <h3>{s.value}</h3>
                            <p>{s.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* ── Continue Learning ── */}
            <div className="sp-section">
                <div className="sp-section-head">
                    <h2>Continue Learning</h2>
                    <Link to="/student/my-courses" className="sp-link-more">View All →</Link>
                </div>

                {loading ? (
                    <p className="sp-loading">Loading your courses...</p>
                ) : enrollments.length === 0 ? (
                    <div className="sp-empty">
                        <span>📭</span>
                        <p>You haven't enrolled in any courses yet.</p>
                        <Link to="/courses" className="sp-btn-primary">Explore Courses</Link>
                    </div>
                ) : (
                    <div className="sp-courses-grid">
                        {enrollments.slice(0, 4).map(e => {
                            const course = e.course;
                            if (!course) return null;
                            return (
                                <div key={e._id} className="sp-course-card" onClick={() => navigate(`/courses/${course._id}`)}>
                                    <div className="sp-course-thumb">
                                        {course.thumbnail
                                            ? <img src={course.thumbnail} alt={course.title} />
                                            : <div className="sp-thumb-placeholder">📚</div>
                                        }
                                        <span className="sp-level-badge">{course.level}</span>
                                    </div>
                                    <div className="sp-course-body">
                                        <span className="sp-cat">{course.category}</span>
                                        <h3>{course.title}</h3>
                                        <p>👨‍🏫 {course.instructorName}</p>
                                        <div className="sp-progress-row">
                                            <div className="sp-progress-bar">
                                                <div className="sp-progress-fill" style={{ width: `${e.progress}%` }} />
                                            </div>
                                            <span>{e.progress}%</span>
                                        </div>
                                        <div className="sp-status-row">
                                            {e.progress === 100
                                                ? <span className="sp-badge green">✅ Completed</span>
                                                : e.progress > 0
                                                    ? <span className="sp-badge blue">📖 In Progress</span>
                                                    : <span className="sp-badge gray">🚀 Not Started</span>
                                            }
                                            <button className="sp-btn-continue">
                                                {e.progress === 0 ? 'Start' : 'Continue'} →
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* ── Recommended ── */}
            {!loading && recommended.length > 0 && (
                <div className="sp-section">
                    <div className="sp-section-head">
                        <h2>Recommended for You</h2>
                        <Link to="/courses" className="sp-link-more">View All →</Link>
                    </div>
                    <div className="sp-rec-grid">
                        {recommended.map(course => (
                            <div key={course._id} className="sp-rec-card" onClick={() => navigate(`/courses/${course._id}`)}>
                                <div className="sp-rec-thumb">
                                    {course.thumbnail
                                        ? <img src={course.thumbnail} alt={course.title} />
                                        : <div className="sp-thumb-placeholder">📚</div>
                                    }
                                </div>
                                <div className="sp-rec-body">
                                    <span className="sp-cat">{course.category}</span>
                                    <h4>{course.title}</h4>
                                    <p>👨‍🏫 {course.instructorName}</p>
                                    <div className="sp-rec-footer">
                                        <strong className="sp-price">₹{course.price}</strong>
                                        <button className="sp-btn-enroll">Explore →</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* ── Quick Links ── */}
            <div className="sp-section">
                <h2>Quick Links</h2>
                <div className="sp-quick-links">
                    {[
                        { icon: '📚', label: 'My Courses', to: '/student/my-courses' },
                        { icon: '🔍', label: 'Browse Courses', to: '/courses' },
                        { icon: '👤', label: 'My Profile', to: '/student/profile' },
                        { icon: '🏠', label: 'Home', to: '/' },
                    ].map((item, i) => (
                        <Link key={i} to={item.to} className="sp-quick-card">
                            <span>{item.icon}</span>
                            <p>{item.label}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
