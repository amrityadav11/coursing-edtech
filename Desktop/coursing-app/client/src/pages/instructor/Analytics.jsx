import { useState, useEffect } from 'react';
import { courseAPI } from '../../services/api';
import '../../styles/InstructorPages.css';

export default function Analytics() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        courseAPI.getMy()
            .then(res => setCourses(res.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const published = courses.filter(c => c.status === 'Published').length;
    const underReview = courses.filter(c => c.status === 'Under Review').length;
    const rejected = courses.filter(c => c.status === 'Rejected').length;
    const draft = courses.filter(c => c.status === 'Draft').length;

    const stats = [
        { label: 'Total Courses', value: courses.length, icon: '📚', color: '#3498db' },
        { label: 'Published', value: published, icon: '🌐', color: '#27ae60' },
        { label: 'Under Review', value: underReview, icon: '⏳', color: '#f39c12' },
        { label: 'Rejected', value: rejected, icon: '❌', color: '#e74c3c' },
    ];

    return (
        <div className="instructor-page">
            <div className="page-header">
                <h1>Analytics</h1>
                <p>Overview of your course performance</p>
            </div>

            {loading ? (
                <p style={{ color: '#7f8c8d' }}>Loading analytics...</p>
            ) : (
                <>
                    <div className="stats-grid">
                        {stats.map((s, i) => (
                            <div key={i} className="stat-card" style={{ borderTopColor: s.color }}>
                                <div className="stat-icon" style={{ color: s.color }}>{s.icon}</div>
                                <div className="stat-content"><h3>{s.value}</h3><p>{s.label}</p></div>
                            </div>
                        ))}
                    </div>

                    {/* Status Breakdown */}
                    <div className="section">
                        <h2>Course Status Breakdown</h2>
                        {courses.length === 0 ? (
                            <div className="empty-state"><p>No courses yet. Create your first course!</p></div>
                        ) : (
                            <div className="courses-table">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>#</th>
                                            <th>Course Title</th>
                                            <th>Category</th>
                                            <th>Level</th>
                                            <th>Price</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {courses.map((c, i) => (
                                            <tr key={c._id}>
                                                <td>{i + 1}</td>
                                                <td className="course-name">{c.title}</td>
                                                <td>{c.category}</td>
                                                <td>{c.level}</td>
                                                <td>${c.price}</td>
                                                <td>
                                                    <span className={`status-badge ${c.status === 'Published' ? 'published' : 'pending-review'}`}>
                                                        {c.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}
