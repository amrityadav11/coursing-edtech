import { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import '../../styles/AdminPages.css';

export default function AdminInstructors() {
    const [instructors, setInstructors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        adminAPI.getInstructors()
            .then(res => setInstructors(res.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const filtered = instructors.filter(ins =>
        ins.name.toLowerCase().includes(search.toLowerCase()) ||
        ins.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="admin-page">
            <div className="page-header">
                <div>
                    <h1>Instructors</h1>
                    <p>{instructors.length} instructors on the platform</p>
                </div>
            </div>

            <div className="section">
                <div className="search-filter">
                    <input
                        className="search-input"
                        placeholder="Search instructors..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                {loading ? <p style={{ color: '#7f8c8d', padding: '20px 0' }}>Loading instructors...</p> : (
                    <>
                        <div className="table-wrap">
                            <table>
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Courses</th>
                                        <th>Joined</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map((ins, i) => (
                                        <tr key={ins._id}>
                                            <td>{i + 1}</td>
                                            <td><strong>{ins.name}</strong></td>
                                            <td>{ins.email}</td>
                                            <td>{ins.courseCount}</td>
                                            <td>{new Date(ins.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {filtered.length === 0 && <div className="empty-state"><p>No instructors found.</p></div>}
                    </>
                )}
            </div>
        </div>
    );
}
