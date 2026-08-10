import '../../styles/AdminPages.css';

const revenueStats = [
    { icon: '💰', label: 'Total Revenue', value: '$42,580', color: '#27ae60' },
    { icon: '📅', label: 'This Month', value: '$6,100', color: '#3498db' },
    { icon: '🎓', label: 'Instructor Payout', value: '$29,806', color: '#9b59b6' },
    { icon: '🏦', label: 'Platform Profit', value: '$12,774', color: '#e94560' },
];

const monthly = [
    { label: 'Jan', total: 2800, payout: 1960, profit: 840 },
    { label: 'Feb', total: 3500, payout: 2450, profit: 1050 },
    { label: 'Mar', total: 4100, payout: 2870, profit: 1230 },
    { label: 'Apr', total: 3800, payout: 2660, profit: 1140 },
    { label: 'May', total: 5200, payout: 3640, profit: 1560 },
    { label: 'Jun', total: 4900, payout: 3430, profit: 1470 },
    { label: 'Jul', total: 6100, payout: 4270, profit: 1830 },
];

const transactions = [
    { id: 1, date: '2024-07-15', type: 'Course Sale', description: 'React Advanced — 12 enrollments', amount: '+$599.88', status: 'Completed' },
    { id: 2, date: '2024-07-14', type: 'Instructor Payout', description: 'Monthly payout — Mike Johnson', amount: '-$1,200.00', status: 'Completed' },
    { id: 3, date: '2024-07-13', type: 'Course Sale', description: 'ML 101 — 8 enrollments', amount: '+$559.92', status: 'Completed' },
    { id: 4, date: '2024-07-12', type: 'Instructor Payout', description: 'Monthly payout — Laura White', amount: '-$980.00', status: 'Pending' },
    { id: 5, date: '2024-07-10', type: 'Refund', description: 'Refund — Node.js Basics', amount: '-$39.99', status: 'Completed' },
];

const maxTotal = Math.max(...monthly.map(m => m.total));

export default function AdminRevenue() {
    return (
        <div className="admin-page">
            <div className="page-header">
                <div>
                    <h1>Revenue</h1>
                    <p>Platform financial overview and transaction history</p>
                </div>
            </div>

            <div className="stats-grid">
                {revenueStats.map((s, i) => (
                    <div key={i} className="stat-card" style={{ borderLeftColor: s.color }}>
                        <div className="stat-card-icon">{s.icon}</div>
                        <div className="stat-card-info">
                            <h3>{s.value}</h3>
                            <p>{s.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Chart */}
            <div className="section">
                <div className="section-header"><h2>Revenue Breakdown (Last 7 Months)</h2></div>
                <div style={{ display: 'flex', gap: 24, marginBottom: 12 }}>
                    {[['#e94560', 'Total'], ['#9b59b6', 'Payout'], ['#27ae60', 'Profit']].map(([c, l]) => (
                        <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <div style={{ width: 12, height: 12, background: c, borderRadius: 2 }}></div>
                            <span style={{ fontSize: 12, color: '#555' }}>{l}</span>
                        </div>
                    ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 200, paddingBottom: 10, borderBottom: '2px solid #e8ecf0', borderLeft: '2px solid #e8ecf0' }}>
                    {monthly.map((m, i) => (
                        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                            <div style={{ width: '100%', display: 'flex', gap: 3, alignItems: 'flex-end', height: 170 }}>
                                {[['#e94560', m.total], ['#9b59b6', m.payout], ['#27ae60', m.profit]].map(([color, val], j) => (
                                    <div key={j} style={{
                                        flex: 1,
                                        height: `${(val / maxTotal) * 160}px`,
                                        background: color,
                                        borderRadius: '3px 3px 0 0',
                                        minHeight: 4
                                    }}></div>
                                ))}
                            </div>
                            <span style={{ fontSize: 11, color: '#7f8c8d', fontWeight: 600 }}>{m.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Transactions */}
            <div className="section">
                <div className="section-header"><h2>Recent Transactions</h2></div>
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Type</th>
                                <th>Description</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.map(t => (
                                <tr key={t.id}>
                                    <td>{new Date(t.date).toLocaleDateString()}</td>
                                    <td>
                                        <span className={`badge ${t.type === 'Course Sale' ? 'badge-blue' : t.type === 'Refund' ? 'badge-red' : 'badge-purple'}`}>
                                            {t.type}
                                        </span>
                                    </td>
                                    <td>{t.description}</td>
                                    <td style={{ fontWeight: 700, color: t.amount.startsWith('+') ? '#27ae60' : '#e74c3c' }}>
                                        {t.amount}
                                    </td>
                                    <td>
                                        <span className={`badge ${t.status === 'Completed' ? 'badge-green' : 'badge-yellow'}`}>
                                            {t.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
