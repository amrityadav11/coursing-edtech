import { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import '../../styles/AdminPages.css';

export default function AdminInstructorRequests() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('Under Review');

    const fetchCourses = (status) => {
        setLoading(true);
        adminAPI.getCourses({ status })
            .then(res => setCourses(res.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    };

    useEffect(() => { fetchCourses(filter); }, [filter]);

    const updateStatus = async (id, status) => {
        try {
            await adminAPI.updateCourseStatus(id, status);
            setCourses(prev => prev.filter(c => c._id !== id));
        } catch { alert('Failed to update status'); }
    };

    const badgeClass = (s) => s === 'Published' ? 'badge-green' : s === 'Rejected' ? 'badge-red' : 'badge-yellow';

    return (
        <div className="admin-page">
            <div className="page-header">
                <div>
                    <h1>Instructor Course Requests</h1>
                    <p>Review courses submitted by instructors and publish or reject them</p>
                </div>
                <span className="badge badge-yellow">{courses.length} showing</span>
            </div>

            <div className="section">
                <div className="search-filter">
                    {['Under Review', 'Published', 'Rejected', 'all'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            style={{
                                padding: '8px 18px', border: 'none', borderRadius: '6px',
                                cursor: 'pointer', fontWeight: 600, fontSize: 13,
                                background: filter === f ? '#e94560' : '#f0f2f5',
                                color: filter === f ? 'white' : '#555', transition: 'all 0.2s'
                            }}
                        >
                            {f === 'all' ? 'All' : f}
                        </button>
                    ))}
                </div>

                {loading ? <p style={{ color: '#7f8c8d', padding: '20px 0' }}>Loading...</p> : (
                    <>
                        <div className="table-wrap">
                            <table>
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Course Title</th>
                                        <th>Instructor</th>
                                        <th>Category</th>
                                        <th>Price</th>
                                        <th>Submitted</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {courses.map((c, i) => (
                                        <tr key={c._id}>
                                            <td>{i + 1}</td>
                                            <td><strong>{c.title}</strong></td>
                                            <td>{c.instructorName}</td>
                                            <td>{c.category}</td>
                                            <td style={{ color: '#27ae60', fontWeight: 600 }}>${c.price}</td>
                                            <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                                            <td><span className={`badge ${badgeClass(c.status)}`}>{c.status}</span></td>
                                            <td>
                                                <div className="action-group">
                                                    {c.status === 'Under Review' && (
                                                        <>
                                                            <button className="btn-sm approve" onClick={() => updateStatus(c._id, 'Published')}>
                                                                ✅ Publish
                                                            </button>
                                                            <button className="btn-sm reject" onClick={() => updateStatus(c._id, 'Rejected')}>
                                                                ❌ Reject
                                                            </button>
                                                        </>
                                                    )}
                                                    {c.status === 'Rejected' && (
                                                        <button className="btn-sm approve" onClick={() => updateStatus(c._id, 'Under Review')}>
                                                            Re-review
                                                        </button>
                                                    )}
                                                    {c.status === 'Published' && (
                                                        <button className="btn-sm reject" onClick={() => updateStatus(c._id, 'Rejected')}>
                                                            Unpublish
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {courses.length === 0 && (
                            <div className="empty-state">
                                <p>No courses with status "{filter === 'all' ? 'any' : filter}" found.</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
