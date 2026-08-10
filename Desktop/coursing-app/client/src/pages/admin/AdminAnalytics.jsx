import '../../styles/AdminPages.css';

const metrics = [
    { icon: '👁️', label: 'Page Views', value: '142,500', change: '+18%', color: '#3498db' },
    { icon: '👤', label: 'New Users', value: '1,240', change: '+12%', color: '#27ae60' },
    { icon: '📚', label: 'Course Enrollments', value: '3,870', change: '+22%', color: '#9b59b6' },
    { icon: '✅', label: 'Completions', value: '2,190', change: '+9%', color: '#e94560' },
];

const enrollMonthly = [
    { label: 'Jan', value: 310 },
    { label: 'Feb', value: 420 },
    { label: 'Mar', value: 380 },
    { label: 'Apr', value: 510 },
    { label: 'May', value: 640 },
    { label: 'Jun', value: 590 },
    { label: 'Jul', value: 720 },
];

const topCourses = [
    { title: 'React Advanced', enrollments: 245, completion: 78, revenue: '$11,200' },
    { title: 'Machine Learning 101', enrollments: 310, completion: 65, revenue: '$19,400' },
    { title: 'Node.js Basics', enrollments: 189, completion: 82, revenue: '$6,800' },
    { title: 'UI/UX Fundamentals', enrollments: 156, completion: 70, revenue: '$7,900' },
];

const maxEnroll = Math.max(...enrollMonthly.map(m => m.value));

export default function AdminAnalytics() {
    return (
        <div className="admin-page">
            <div className="page-header">
                <div>
                    <h1>Analytics</h1>
                    <p>Platform-wide performance insights and metrics</p>
                </div>
            </div>

            <div className="stats-grid">
                {metrics.map((m, i) => (
                    <div key={i} className="stat-card" style={{ borderLeftColor: m.color }}>
                        <div className="stat-card-icon">{m.icon}</div>
                        <div className="stat-card-info">
                            <h3>{m.value}</h3>
                            <p>{m.label} <span style={{ color: '#27ae60', fontWeight: 700, marginLeft: 6 }}>{m.change}</span></p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Enrollment Trend */}
            <div className="section">
                <div className="section-header"><h2>Enrollment Trend (Last 7 Months)</h2></div>
                <div className="bar-chart" style={{ height: 220 }}>
                    {enrollMonthly.map((m, i) => (
                        <div key={i} className="bar-wrap">
                            <div className="bar" style={{ height: `${(m.value / maxEnroll) * 170}px`, background: 'linear-gradient(180deg,#3498db,#2980b9)' }}>
                                <span className="bar-val">{m.value}</span>
                            </div>
                            <span className="bar-label">{m.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Top Performing Courses */}
            <div className="section">
                <div className="section-header"><h2>Top Performing Courses</h2></div>
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Course Title</th>
                                <th>Enrollments</th>
                                <th>Completion Rate</th>
                                <th>Revenue</th>
                            </tr>
                        </thead>
                        <tbody>
                            {topCourses.map((c, i) => (
                                <tr key={i}>
                                    <td>{i + 1}</td>
                                    <td><strong>{c.title}</strong></td>
                                    <td>{c.enrollments}</td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                            <div style={{ flex: 1, height: 8, background: '#e8ecf0', borderRadius: 4, overflow: 'hidden' }}>
                                                <div style={{ width: `${c.completion}%`, height: '100%', background: '#27ae60', borderRadius: 4 }}></div>
                                            </div>
                                            <span style={{ fontSize: 12, fontWeight: 600 }}>{c.completion}%</span>
                                        </div>
                                    </td>
                                    <td style={{ color: '#27ae60', fontWeight: 700 }}>{c.revenue}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
