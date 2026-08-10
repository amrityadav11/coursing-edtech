import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { courseAPI } from '../../services/api';
import '../../styles/InstructorPages.css';

export default function Dashboard() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        courseAPI.getMy()
            .then(res => setCourses(res.data))
            .catch(err => console.error('Failed to load courses:', err))
            .finally(() => setLoading(false));
    }, []);

    const published = courses.filter(c => c.status === 'Published').length;
    const underReview = courses.filter(c => c.status === 'Under Review').length;
    const rejected = courses.filter(c => c.status === 'Rejected').length;

    const stats = [
        { label: 'Total Courses', value: courses.length, icon: '📚', color: '#3498db' },
        { label: 'Published', value: published, icon: '🌐', color: '#27ae60' },
        { label: 'Under Review', value: underReview, icon: '⏳', color: '#f39c12' },
        { label: 'Rejected', value: rejected, icon: '❌', color: '#e74c3c' },
    ];

    return (
        <div className="instructor-page">
            <div className="page-header">
                <h1>Dashboard</h1>
                <p>Welcome back, {user.name || 'Instructor'}! 👋</p>
            </div>

            {/* Stats */}
            <div className="stats-grid">
                {stats.map((s, i) => (
                    <div key={i} className="stat-card" style={{ borderTopColor: s.color }}>
                        <div className="stat-icon" style={{ color: s.color }}>{s.icon}</div>
                        <div className="stat-content">
                            <h3>{s.value}</h3>
                            <p>{s.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Courses Table */}
            <div className="section">
                <h2>My Courses</h2>
                {loading ? (
                    <p style={{ color: '#7f8c8d' }}>Loading courses...</p>
                ) : courses.length === 0 ? (
                    <div className="empty-state">
                        <p>No courses yet. <button className="btn-success" style={{ marginLeft: 8 }} onClick={() => navigate('/instructor/my-courses')}>Create your first course</button></p>
                    </div>
                ) : (
                    <div className="courses-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Course Name</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {courses.map(course => (
                                    <tr key={course._id}>
                                        <td className="course-name">{course.title}</td>
                                        <td>{course.category}</td>
                                        <td>${course.price}</td>
                                        <td>
                                            <span className={`status-badge ${course.status === 'Published' ? 'published' : 'pending-review'}`}>
                                                {course.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
                <h2>Quick Actions</h2>
                <div className="action-buttons">
                    <button className="action-btn primary" onClick={() => navigate('/instructor/my-courses')}>
                        <span>➕</span> Create New Course
                    </button>
                    <button className="action-btn secondary" onClick={() => navigate('/instructor/analytics')}>
                        <span>📊</span> View Analytics
                    </button>
                    <button className="action-btn secondary" onClick={() => navigate('/instructor/students')}>
                        <span>👥</span> View Students
                    </button>
                </div>
            </div>
        </div>
    );
}
