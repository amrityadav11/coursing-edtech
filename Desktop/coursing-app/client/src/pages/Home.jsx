import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { courseAPI } from '../services/api';
import AuthModal from '../components/AuthModal';
import './Home.css';

const CATEGORIES = ['All', 'Programming', 'Design', 'Data Science', 'AI/ML', 'Mobile', 'Business', 'Marketing'];

export default function Home({ onAuthSuccess }) {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(null);
    const [search, setSearch] = useState('');
    const [searchInput, setSearchInput] = useState('');
    const navigate = useNavigate();
    const isLoggedIn = !!localStorage.getItem('token');

    useEffect(() => {
        courseAPI.getPublic()
            .then(r => setCourses(r.data))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        setSearch(searchInput.trim());
    };

    const filtered = courses.filter(c =>
        !search ||
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.category.toLowerCase().includes(search.toLowerCase()) ||
        c.instructorName.toLowerCase().includes(search.toLowerCase())
    );

    const featured = filtered.slice(0, 8); // 2 rows of 4

    const stats = [
        { icon: '🎓', value: '10K+', label: 'Students Enrolled' },
        { icon: '📚', value: '200+', label: 'Expert Courses' },
        { icon: '👨‍🏫', value: '50+', label: 'Top Instructors' },
        { icon: '🌍', value: '30+', label: 'Countries Reached' },
    ];

    const testimonials = [
        { name: 'Priya Sharma', role: 'Software Engineer', text: 'Coursing helped me land my dream job! The courses are practical and up to date.', avatar: '👩‍💻' },
        { name: 'James Walker', role: 'UI/UX Designer', text: 'The design courses are exceptional. My freelance income doubled in 3 months.', avatar: '👨‍🎨' },
        { name: 'Meera Patel', role: 'Data Analyst', text: 'Best platform for data science. Real projects, real skills — highly recommend.', avatar: '👩‍🔬' },
    ];

    return (
        <div className="home-page">

            {/* ── Hero ── */}
            <section className="home-hero">
                <div className="hero-inner">
                    <h1 className="anim-fade-in-down">Learn. Grow. Succeed.</h1>
                    <p className="anim-fade-in-up delay-1">Explore thousands of expert-led courses in tech, design, business and more.</p>

                    {/* Search bar */}
                    <form className="hero-search anim-fade-in-up delay-2" onSubmit={handleSearch}>
                        <input
                            type="text"
                            placeholder="Search courses, skills, instructors..."
                            value={searchInput}
                            onChange={e => setSearchInput(e.target.value)}
                        />
                        <button type="submit">🔍 Search</button>
                    </form>

                    <div className="hero-actions anim-fade-in-up delay-3">
                        {!isLoggedIn && (
                            <>
                                <button className="btn-hero-primary" onClick={() => setModal('signup')}>Start Learning Free</button>
                                <button className="btn-hero-outline" onClick={() => setModal('login')}>Login</button>
                            </>
                        )}
                        {isLoggedIn && (
                            <Link to="/courses"><button className="btn-hero-primary">Browse All Courses</button></Link>
                        )}
                    </div>
                </div>
            </section>

            {/* ── Stats ── */}
            <section className="home-stats">
                <div className="container">
                    {stats.map((s, i) => (
                        <div key={i} className="stat-item reveal" style={{ animationDelay: `${i * 0.15}s` }}>
                            <span className="stat-icon anim-bounce-in" style={{ animationDelay: `${0.3 + i * 0.15}s` }}>{s.icon}</span>
                            <span className="stat-value">{s.value}</span>
                            <span className="stat-label">{s.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Featured Courses (2 rows) ── */}
            <section className="home-courses">
                <div className="container">
                    <div className="section-head reveal">
                        <h2 className="anim-fade-in-down">Featured Courses</h2>
                        <p className="anim-fade-in-up delay-1">Handpicked courses to get you started on your journey</p>
                    </div>

                    {search && (
                        <div className="search-result-info anim-fade-in">
                            Showing results for "<strong>{search}</strong>" — {filtered.length} course{filtered.length !== 1 ? 's' : ''} found
                            <button onClick={() => { setSearch(''); setSearchInput(''); }} className="clear-search">✕ Clear</button>
                        </div>
                    )}

                    {loading ? (
                        <div className="loading-grid">
                            {[1, 2, 3, 4].map(i => <div key={i} className="course-skeleton" />)}
                        </div>
                    ) : featured.length === 0 ? (
                        <p className="no-courses anim-fade-in">No courses found{search ? ` for "${search}"` : ' yet. Check back soon!'}.</p>
                    ) : (
                        <div className="courses-grid-home">
                            {featured.map((course, idx) => (
                                <div key={course._id} style={{ animation: `fadeInUp 0.6s ease both`, animationDelay: `${idx * 0.1}s` }}>
                                    <CourseCard course={course} onEnroll={() => setModal('login')} isLoggedIn={isLoggedIn} />
                                </div>
                            ))}
                        </div>
                    )}

                    {filtered.length > 8 && (
                        <div className="view-all-wrap anim-fade-in-up delay-4">
                            <Link to="/courses" className="btn-view-all">View All {filtered.length} Courses →</Link>
                        </div>
                    )}
                    {!loading && filtered.length > 0 && filtered.length <= 8 && (
                        <div className="view-all-wrap anim-fade-in-up delay-4">
                            <Link to="/courses" className="btn-view-all">Explore All Courses →</Link>
                        </div>
                    )}
                </div>
            </section>

            {/* ── Categories ── */}
            <section className="home-categories">
                <div className="container">
                    <div className="section-head reveal">
                        <h2 className="anim-fade-in-down">Browse by Category</h2>
                        <p className="anim-fade-in-up delay-1">Find the right course for your goals</p>
                    </div>
                    <div className="categories-grid">
                        {[
                            { name: 'Programming', icon: '💻', color: '#3498db' },
                            { name: 'Design', icon: '🎨', color: '#e74c3c' },
                            { name: 'Data Science', icon: '📊', color: '#9b59b6' },
                            { name: 'AI/ML', icon: '🤖', color: '#1abc9c' },
                            { name: 'Mobile', icon: '📱', color: '#f39c12' },
                            { name: 'Business', icon: '💼', color: '#2ecc71' },
                            { name: 'Marketing', icon: '📣', color: '#e67e22' },
                            { name: 'Other', icon: '📚', color: '#95a5a6' },
                        ].map((cat, i) => (
                            <Link key={i} to={`/courses?category=${cat.name}`} className="cat-card reveal" style={{ animationDelay: `${i * 0.08}s` }}>
                                <span className="cat-icon anim-float" style={{ animationDelay: `${i * 0.1}s` }}>{cat.icon}</span>
                                <span className="cat-name">{cat.name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Why Coursing ── */}
            <section className="home-why">
                <div className="container">
                    <div className="section-head reveal">
                        <h2 className="anim-fade-in-down">Why Choose Coursing?</h2>
                        <p className="anim-fade-in-up delay-1">Everything you need to succeed in one place</p>
                    </div>
                    <div className="why-grid">
                        {[
                            { icon: '🏆', title: 'Expert Instructors', desc: 'Learn from industry professionals with proven track records.' },
                            { icon: '⏰', title: 'Learn at Your Pace', desc: 'Lifetime access — study on your schedule, from anywhere.' },
                            { icon: '🎓', title: 'Earn Certificates', desc: 'Get recognized certificates upon course completion.' },
                            { icon: '💳', title: 'Secure Payments', desc: 'Pay safely via UPI, cards, or net banking powered by Razorpay.' },
                            { icon: '📱', title: 'Mobile Friendly', desc: 'Learn seamlessly on any device — phone, tablet, or desktop.' },
                            { icon: '🌐', title: 'Global Community', desc: 'Connect with 10,000+ learners from around the world.' },
                        ].map((w, i) => (
                            <div key={i} className="why-card reveal" style={{ animationDelay: `${i * 0.1}s` }}>
                                <span className="why-icon anim-bounce-in" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>{w.icon}</span>
                                <h3>{w.title}</h3>
                                <p>{w.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Testimonials ── */}
            <section className="home-testimonials">
                <div className="container">
                    <div className="section-head reveal">
                        <h2 className="anim-fade-in-down">What Our Students Say</h2>
                        <p className="anim-fade-in-up delay-1">Real stories from real learners</p>
                    </div>
                    <div className="testimonials-grid">
                        {testimonials.map((t, i) => (
                            <div key={i} className="testimonial-card reveal" style={{ animationDelay: `${i * 0.12}s` }}>
                                <p className="testimonial-text">"{t.text}"</p>
                                <div className="testimonial-author">
                                    <span className="testimonial-avatar anim-bounce-in" style={{ animationDelay: `${0.3 + i * 0.12}s` }}>{t.avatar}</span>
                                    <div>
                                        <strong>{t.name}</strong>
                                        <span>{t.role}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Bottom CTA ── */}
            {!isLoggedIn && (
                <section className="home-cta">
                    <div className="container" style={{ textAlign: 'center' }}>
                        <h2 className="anim-fade-in-down">Ready to transform your career?</h2>
                        <p className="anim-fade-in-up delay-1">Join thousands of learners already growing with Coursing.</p>
                        <div className="cta-buttons anim-fade-in-up delay-2">
                            <button onClick={() => setModal('signup')} className="btn-cta-primary">Get Started — It's Free</button>
                            <Link to="/courses"><button className="btn-cta-outline">Browse Courses</button></Link>
                        </div>
                    </div>
                </section>
            )}

            {modal && (
                <AuthModal
                    mode={modal}
                    onClose={() => setModal(null)}
                    onSuccess={onAuthSuccess}
                    redirectTo="/courses"
                />
            )}
        </div>
    );
}

// ── Course Card Component ────────────────────────────────────────────────────
function CourseCard({ course, onEnroll, isLoggedIn }) {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/courses/${course._id}`);
    };

    return (
        <div className="home-course-card" onClick={handleClick}>
            <div className="hcc-thumb">
                {course.thumbnail
                    ? <img src={course.thumbnail} alt={course.title} />
                    : <div className="hcc-thumb-placeholder">📚</div>
                }
                <span className="hcc-level">{course.level}</span>
            </div>
            <div className="hcc-body">
                <span className="hcc-category">{course.category}</span>
                <h3 className="hcc-title">{course.title}</h3>
                <p className="hcc-instructor">👨‍🏫 {course.instructorName}</p>
                <div className="hcc-footer">
                    <span className="hcc-price">{course.price === 0 ? 'Free' : `₹${course.price}`}</span>
                    <button
                        className="hcc-btn"
                        onClick={(e) => { e.stopPropagation(); handleClick(); }}
                    >
                        Explore →
                    </button>
                </div>
            </div>
        </div>
    );
}
