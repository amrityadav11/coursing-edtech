import { useState, useEffect } from 'react';
import { courseAPI } from '../../services/api';
import '../../styles/InstructorPages.css';

export default function Earnings() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        courseAPI.getMy()
            .then(res => setCourses(res.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const publishedCourses = courses.filter(c => c.status === 'Published');

    return (
        <div className="instructor-page">
            <div className="page-header">
                <h1>Earnings</h1>
                <p>Your course revenue overview</p>
            </div>

            {loading ? (
                <p style={{ color: '#7f8c8d' }}>Loading earnings data...</p>
            ) : (
                <>
                    <div className="stats-grid">
                        <div className="stat-card" style={{ borderTopColor: '#27ae60' }}>
                            <div className="stat-icon" style={{ color: '#27ae60' }}>🌐</div>
                            <div className="stat-content">
                                <h3>{publishedCourses.length}</h3>
                                <p>Published Courses</p>
                            </div>
                        </div>
                        <div className="stat-card" style={{ borderTopColor: '#3498db' }}>
                            <div className="stat-icon" style={{ color: '#3498db' }}>📚</div>
                            <div className="stat-content">
                                <h3>{courses.length}</h3>
                                <p>Total Courses Created</p>
                            </div>
                        </div>
                    </div>

                    <div className="section">
                        <h2>Published Courses</h2>
                        {publishedCourses.length === 0 ? (
                            <div className="empty-state">
                                <p>No published courses yet. Submit a course for review to start earning.</p>
                            </div>
                        ) : (
                            <div className="courses-table">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>#</th>
                                            <th>Course Title</th>
                                            <th>Category</th>
                                            <th>Price</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {publishedCourses.map((c, i) => (
                                            <tr key={c._id}>
                                                <td>{i + 1}</td>
                                                <td className="course-name">{c.title}</td>
                                                <td>{c.category}</td>
                                                <td className="price">${c.price}</td>
                                                <td>
                                                    <span className="status-badge published">Published 🌐</span>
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
