import { useEffect, useState } from 'react';
import { adminAPI } from '../../services/api';
import '../../styles/AdminPages.css';

export default function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const admin = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        adminAPI.getStats()
            .then(res => setStats(res.data))
            .catch(err => {
                const msg = err.response?.data?.message || err.message || 'Unknown error';
                setError(`Failed to load stats: ${msg}. Make sure the backend server is running on port 5000.`);
            })
            .finally(() => setLoading(false));
    }, []);

    const cards = stats ? [
        { icon: '👥', value: stats.totalUsers, label: 'Total Users', color: '#3498db' },
        { icon: '🎓', value: stats.totalInstructors, label: 'Instructors', color: '#27ae60' },
        { icon: '🧑‍🎓', value: stats.totalStudents, label: 'Students', color: '#9b59b6' },
        { icon: '📚', value: stats.totalCourses, label: 'Total Courses', color: '#f39c12' },
        { icon: '🌐', value: stats.publishedCourses, label: 'Published Courses', color: '#1abc9c' },
        { icon: '📋', value: stats.pendingRequests, label: 'Pending Reviews', color: '#e94560' },
    ] : [];

    return (
        <div className="admin-page">
            <div className="page-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>Welcome back, {admin.name || 'Admin'} 👋</p>
                </div>
            </div>

            {loading && <p style={{ color: '#7f8c8d' }}>Loading stats...</p>}
            {error && <p style={{ color: '#e74c3c' }}>{error}</p>}

            {stats && (
                <>
                    <div className="stats-grid">
                        {cards.map((c, i) => (
                            <div key={i} className="stat-card" style={{ borderLeftColor: c.color }}>
                                <div className="stat-card-icon">{c.icon}</div>
                                <div className="stat-card-info">
                                    <h3>{c.value}</h3>
                                    <p>{c.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Recent Users */}
                    <div className="section">
                        <div className="section-header"><h2>Recently Registered Users</h2></div>
                        {stats.recentUsers.length === 0
                            ? <p style={{ color: '#aaa', fontSize: 14 }}>No users yet.</p>
                            : (
                                <div className="table-wrap">
                                    <table>
                                        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
                                        <tbody>
                                            {stats.recentUsers.map(u => (
                                                <tr key={u._id}>
                                                    <td><strong>{u.name}</strong></td>
                                                    <td>{u.email}</td>
                                                    <td><span className={`badge ${u.role === 'admin' ? 'badge-red' : u.role === 'instructor' ? 'badge-purple' : 'badge-blue'}`}>{u.role}</span></td>
                                                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )
                        }
                    </div>

                    {/* Recent Courses */}
                    <div className="section">
                        <div className="section-header"><h2>Recently Submitted Courses</h2></div>
                        {stats.recentCourses.length === 0
                            ? <p style={{ color: '#aaa', fontSize: 14 }}>No courses yet.</p>
                            : (
                                <div className="table-wrap">
                                    <table>
                                        <thead><tr><th>Title</th><th>Instructor</th><th>Status</th><th>Date</th></tr></thead>
                                        <tbody>
                                            {stats.recentCourses.map(c => (
                                                <tr key={c._id}>
                                                    <td><strong>{c.title}</strong></td>
                                                    <td>{c.instructorName}</td>
                                                    <td>
                                                        <span className={`badge ${c.status === 'Published' ? 'badge-green' : c.status === 'Under Review' ? 'badge-yellow' : c.status === 'Rejected' ? 'badge-red' : 'badge-gray'}`}>
                                                            {c.status}
                                                        </span>
                                                    </td>
                                                    <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )
                        }
                    </div>
                </>
            )}
        </div>
    );
}
