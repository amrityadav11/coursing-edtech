import { useState, useEffect, useCallback } from 'react';
import { adminAPI } from '../../services/api';
import '../../styles/AdminPages.css';

export default function AdminCourses() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    const fetchCourses = useCallback(() => {
        setLoading(true);
        adminAPI.getCourses({ status: filter, search })
            .then(res => setCourses(res.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [filter, search]);

    useEffect(() => {
        const t = setTimeout(fetchCourses, 400);
        return () => clearTimeout(t);
    }, [fetchCourses]);

    const updateStatus = async (id, status) => {
        try {
            await adminAPI.updateCourseStatus(id, status);
            setCourses(prev => prev.map(c => c._id === id ? { ...c, status, isPublic: status === 'Published' } : c));
        } catch { alert('Failed to update status'); }
    };

    const deleteCourse = async (id, title) => {
        if (!window.confirm(`Delete course "${title}"?`)) return;
        try {
            await adminAPI.deleteCourse(id);
            setCourses(prev => prev.filter(c => c._id !== id));
        } catch { alert('Failed to delete course'); }
    };

    const badgeClass = (s) => s === 'Published' ? 'badge-green' : s === 'Under Review' ? 'badge-yellow' : s === 'Rejected' ? 'badge-red' : 'badge-gray';

    return (
        <div className="admin-page">
            <div className="page-header">
                <div>
                    <h1>All Courses</h1>
                    <p>{courses.length} courses found</p>
                </div>
            </div>

            <div className="section">
                <div className="search-filter">
                    <input
                        className="search-input"
                        placeholder="Search by title or instructor..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                    {['all', 'Published', 'Under Review', 'Draft', 'Rejected'].map(f => (
                        <button key={f}
                            onClick={() => setFilter(f)}
                            style={{
                                padding: '8px 14px', border: 'none', borderRadius: '6px',
                                cursor: 'pointer', fontWeight: 600, fontSize: 13,
                                background: filter === f ? '#e94560' : '#f0f2f5',
                                color: filter === f ? 'white' : '#555', transition: 'all 0.2s', whiteSpace: 'nowrap'
                            }}
                        >
                            {f === 'all' ? 'All' : f}
                        </button>
                    ))}
                </div>

                {loading ? <p style={{ color: '#7f8c8d', padding: '20px 0' }}>Loading courses...</p> : (
                    <>
                        <div className="table-wrap">
                            <table>
                                <thead>
                                    <tr>
                                        <th>#</th><th>Title</th><th>Instructor</th><th>Category</th>
                                        <th>Price</th><th>Status</th><th>Public</th><th>Actions</th>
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
                                            <td><span className={`badge ${badgeClass(c.status)}`}>{c.status}</span></td>
                                            <td>{c.isPublic ? '🌐 Yes' : '🔒 No'}</td>
                                            <td>
                                                <div className="action-group">
                                                    {c.status === 'Under Review' && (
                                                        <>
                                                            <button className="btn-sm publish" onClick={() => updateStatus(c._id, 'Published')}>🌐 Publish</button>
                                                            <button className="btn-sm reject" onClick={() => updateStatus(c._id, 'Rejected')}>Reject</button>
                                                        </>
                                                    )}
                                                    {c.status === 'Published' && (
                                                        <button className="btn-sm reject" onClick={() => updateStatus(c._id, 'Rejected')}>Unpublish</button>
                                                    )}
                                                    {(c.status === 'Rejected' || c.status === 'Draft') && (
                                                        <button className="btn-sm approve" onClick={() => updateStatus(c._id, 'Published')}>🌐 Publish</button>
                                                    )}
                                                    <button className="btn-sm delete" onClick={() => deleteCourse(c._id, c.title)}>Delete</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {courses.length === 0 && <div className="empty-state"><p>No courses found.</p></div>}
                    </>
                )}
            </div>
        </div>
    );
}
