import { useState } from 'react';
import '../../styles/AdminPages.css';

const allLogs = [
    { id: 1, level: 'info', actor: 'Admin', action: 'Published course "React Advanced"', time: '2024-07-15 10:25', ip: '192.168.1.1' },
    { id: 2, level: 'success', actor: 'System', action: 'New user registration: john@example.com', time: '2024-07-15 09:40', ip: '192.168.1.22' },
    { id: 3, level: 'warning', actor: 'Admin', action: 'Instructor request rejected: james@example.com', time: '2024-07-14 16:10', ip: '192.168.1.1' },
    { id: 4, level: 'success', actor: 'Admin', action: 'Instructor approved: carlos@example.com', time: '2024-07-14 14:55', ip: '192.168.1.1' },
    { id: 5, level: 'info', actor: 'System', action: 'Monthly payout processed for 12 instructors', time: '2024-07-14 12:00', ip: 'System' },
    { id: 6, level: 'danger', actor: 'Admin', action: 'User account disabled: alex@example.com', time: '2024-07-13 11:30', ip: '192.168.1.1' },
    { id: 7, level: 'info', actor: 'Admin', action: 'Course "Data Science Pro" moved to Under Review', time: '2024-07-13 10:00', ip: '192.168.1.1' },
    { id: 8, level: 'success', actor: 'System', action: 'Enrollment: 5 new students in "Machine Learning 101"', time: '2024-07-12 15:45', ip: 'System' },
    { id: 9, level: 'warning', actor: 'Admin', action: 'Course "Flutter Mobile Dev" rejected', time: '2024-07-12 09:20', ip: '192.168.1.1' },
    { id: 10, level: 'info', actor: 'System', action: 'Backup completed successfully', time: '2024-07-11 03:00', ip: 'System' },
];

const levelConfig = {
    info: { dot: '#3498db', badge: 'badge-blue', label: 'Info' },
    success: { dot: '#27ae60', badge: 'badge-green', label: 'Success' },
    warning: { dot: '#f39c12', badge: 'badge-yellow', label: 'Warning' },
    danger: { dot: '#e74c3c', badge: 'badge-red', label: 'Danger' },
};

export default function AdminActivityLogs() {
    const [filter, setFilter] = useState('All');
    const [search, setSearch] = useState('');

    const filtered = allLogs.filter(log => {
        const matchFilter = filter === 'All' || log.level === filter.toLowerCase();
        const matchSearch = log.action.toLowerCase().includes(search.toLowerCase()) ||
            log.actor.toLowerCase().includes(search.toLowerCase());
        return matchFilter && matchSearch;
    });

    return (
        <div className="admin-page">
            <div className="page-header">
                <div>
                    <h1>Activity Logs</h1>
                    <p>Complete audit trail of all admin and system actions</p>
                </div>
                <button className="btn-primary" onClick={() => alert('Logs exported!')}>
                    ⬇️ Export Logs
                </button>
            </div>

            <div className="section">
                <div className="search-filter">
                    <input
                        className="search-input"
                        placeholder="Search logs..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                    {['All', 'Info', 'Success', 'Warning', 'Danger'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            style={{
                                padding: '8px 16px',
                                border: 'none', borderRadius: '6px',
                                cursor: 'pointer', fontWeight: 600, fontSize: 13,
                                background: filter === f ? '#e94560' : '#f0f2f5',
                                color: filter === f ? 'white' : '#555',
                                transition: 'all 0.2s', whiteSpace: 'nowrap'
                            }}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Log list */}
                <div>
                    {filtered.map(log => {
                        const cfg = levelConfig[log.level];
                        return (
                            <div key={log.id} className="log-entry">
                                <div className="log-dot" style={{ background: cfg.dot }}></div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                                        <span className={`badge ${cfg.badge}`}>{cfg.label}</span>
                                        <span style={{ fontSize: 13, fontWeight: 600, color: '#1a1a2e' }}>{log.actor}</span>
                                        <span className="log-text">{log.action}</span>
                                    </div>
                                    <div style={{ fontSize: 12, color: '#aaa', marginTop: 4 }}>
                                        IP: {log.ip}
                                    </div>
                                </div>
                                <span className="log-time">{log.time}</span>
                            </div>
                        );
                    })}
                </div>
                {filtered.length === 0 && <div className="empty-state"><p>No logs found.</p></div>}
            </div>
        </div>
    );
}
