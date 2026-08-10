import { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import '../../styles/InstructorPages.css';

export default function Students() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        // Fetch all students from the platform (for instructor view)
        adminAPI.getUsers({ role: 'student' })
            .then(res => setStudents(res.data))
            .catch(err => console.error('Failed to load students:', err))
            .finally(() => setLoading(false));
    }, []);

    const filtered = students.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="instructor-page">
            <div className="page-header">
                <h1>Students</h1>
                <p>Total Platform Students: {students.length}</p>
            </div>

            <div className="filters-section">
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="search-input"
                    />
                </div>
            </div>

            {loading ? (
                <p style={{ padding: 20, color: '#7f8c8d' }}>Loading students...</p>
            ) : (
                <div className="students-table">
                    {filtered.length === 0 ? (
                        <div className="empty-state">
                            <p>No students found.</p>
                        </div>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Student Name</th>
                                    <th>Email</th>
                                    <th>Joined</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((s, i) => (
                                    <tr key={s._id}>
                                        <td>{i + 1}</td>
                                        <td className="student-name">{s.name}</td>
                                        <td className="email">{s.email}</td>
                                        <td className="date">{new Date(s.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}
        </div>
    );
}
