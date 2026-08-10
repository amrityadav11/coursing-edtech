import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { paymentAPI } from '../../services/api';
import './Student.css';

export default function StudentMyCourses() {
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');
    const navigate = useNavigate();

    useEffect(() => {
        paymentAPI.myEnrollments()
            .then(res => setEnrollments(res.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const filtered = enrollments.filter(e => {
        if (filter === 'All') return true;
        if (filter === 'Completed') return e.progress === 100;
        if (filter === 'In Progress') return e.progress > 0 && e.progress < 100;
        if (filter === 'Not Started') return e.progress === 0;
        return true;
    });

    return (
        <div className="student-page">
            <div className="sp-header">
                <div>
                    <h1>My Courses</h1>
                    <p>{enrollments.length} courses enrolled</p>
                </div>
                <Link to="/courses" className="sp-btn-primary">+ Enroll More</Link>
            </div>

            {/* Filter tabs */}
            <div className="sp-filters">
                {['All', 'Not Started', 'In Progress', 'Completed'].map(f => (
                    <button
                        key={f}
                        className={`sp-filter-btn ${filter === f ? 'active' : ''}`}
                        onClick={() => setFilter(f)}
                    >
                        {f}
                        <span className="sp-filter-count">
                            {f === 'All'
                                ? enrollments.length
                                : f === 'Completed'
                                    ? enrollments.filter(e => e.progress === 100).length
                                    : f === 'In Progress'
                                        ? enrollments.filter(e => e.progress > 0 && e.progress < 100).length
                                        : enrollments.filter(e => e.progress === 0).length
                            }
                        </span>
                    </button>
                ))}
            </div>

            {loading ? (
                <p className="sp-loading">Loading your courses...</p>
            ) : filtered.length === 0 ? (
                <div className="sp-empty">
                    <span>📭</span>
                    <p>{filter === 'All' ? "You haven't enrolled in any courses yet." : `No ${filter.toLowerCase()} courses.`}</p>
                    {filter === 'All' && <Link to="/courses" className="sp-btn-primary">Browse Courses</Link>}
                </div>
            ) : (
                <div className="sp-courses-grid-full">
                    {filtered.map(e => {
                        const course = e.course;
                        if (!course) return null;
                        return (
                            <div key={e._id} className="sp-course-card-full">
                                <div className="spcf-thumb">
                                    {course.thumbnail
                                        ? <img src={course.thumbnail} alt={course.title} />
                                        : <div className="sp-thumb-placeholder">📚</div>
                                    }
                                </div>
                                <div className="spcf-body">
                                    <span className="sp-cat">{course.category}</span>
                                    <h3>{course.title}</h3>
                                    <p className="spcf-instructor">👨‍🏫 {course.instructorName}</p>
                                    <p className="spcf-desc">
                                        {course.description?.slice(0, 100)}...
                                    </p>
                                    <div className="sp-progress-row">
                                        <div className="sp-progress-bar">
                                            <div className="sp-progress-fill" style={{ width: `${e.progress}%` }} />
                                        </div>
                                        <span>{e.progress}% complete</span>
                                    </div>
                                    <div className="spcf-meta">
                                        <span>Enrolled: {new Date(e.enrolledAt).toLocaleDateString()}</span>
                                        <span>Paid: ₹{e.amount}</span>
                                    </div>
                                </div>
                                <div className="spcf-actions">
                                    {e.progress === 100
                                        ? <span className="sp-badge green">✅ Completed</span>
                                        : e.progress > 0
                                            ? <span className="sp-badge blue">📖 In Progress</span>
                                            : <span className="sp-badge gray">🚀 Not Started</span>
                                    }
                                    <button
                                        className="sp-btn-primary"
                                        onClick={() => navigate(`/courses/${course._id}`)}
                                    >
                                        {e.progress === 0 ? 'Start Course' : 'Continue'}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
