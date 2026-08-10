import { useState, useEffect, useCallback } from 'react';
import { adminAPI } from '../../services/api';
import '../../styles/AdminPages.css';

export default function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [role, setRole] = useState('all');

    const fetchUsers = useCallback(() => {
        setLoading(true);
        adminAPI.getUsers({ role, search })
            .then(res => setUsers(res.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [role, search]);

    useEffect(() => {
        const t = setTimeout(fetchUsers, 400);
        return () => clearTimeout(t);
    }, [fetchUsers]);

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Delete user "${name}"? This cannot be undone.`)) return;
        try {
            await adminAPI.deleteUser(id);
            setUsers(prev => prev.filter(u => u._id !== id));
        } catch { alert('Failed to delete user'); }
    };

    const roleBadge = (r) => r === 'admin' ? 'badge-red' : r === 'instructor' ? 'badge-purple' : 'badge-blue';

    return (
        <div className="admin-page">
            <div className="page-header">
                <div>
                    <h1>Users</h1>
                    <p>{users.length} total users registered</p>
                </div>
            </div>

            <div className="section">
                <div className="search-filter">
                    <input
                        className="search-input"
                        placeholder="Search by name or email..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                    <select className="filter-select" value={role} onChange={e => setRole(e.target.value)}>
                        <option value="all">All Roles</option>
                        <option value="student">Student</option>
                        <option value="instructor">Instructor</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>

                {loading ? <p style={{ color: '#7f8c8d', padding: '20px 0' }}>Loading users...</p> : (
                    <>
                        <div className="table-wrap">
                            <table>
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>Joined</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((u, i) => (
                                        <tr key={u._id}>
                                            <td>{i + 1}</td>
                                            <td><strong>{u.name}</strong></td>
                                            <td>{u.email}</td>
                                            <td><span className={`badge ${roleBadge(u.role)}`}>{u.role}</span></td>
                                            <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                                            <td>
                                                <div className="action-group">
                                                    <button className="btn-sm delete" onClick={() => handleDelete(u._id, u.name)}>
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {users.length === 0 && <div className="empty-state"><p>No users found.</p></div>}
                    </>
                )}
            </div>
        </div>
    );
}
