import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courseAPI, paymentAPI } from '../services/api';
import AuthModal from '../components/AuthModal';
import './CourseDetail.css';

export default function CourseDetail({ onAuthSuccess }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [enrolled, setEnrolled] = useState(false);
    const [paying, setPaying] = useState(false);
    const [modal, setModal] = useState(null);
    const isLoggedIn = !!localStorage.getItem('token');

    useEffect(() => {
        courseAPI.getPublic()
            .then(res => {
                const found = res.data.find(c => c._id === id);
                setCourse(found || null);
            })
            .finally(() => setLoading(false));
    }, [id]);

    useEffect(() => {
        if (isLoggedIn && id) {
            paymentAPI.checkEnrollment(id)
                .then(res => setEnrolled(res.data.enrolled))
                .catch(() => { });
        }
    }, [id, isLoggedIn]);

    const loadRazorpay = () =>
        new Promise(resolve => {
            if (window.Razorpay) return resolve(true);
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });

    const handleBuy = async () => {
        if (!isLoggedIn) { setModal('login'); return; }
        setPaying(true);
        try {
            const loaded = await loadRazorpay();
            if (!loaded) { alert('Failed to load Razorpay. Check your internet connection.'); return; }

            const { data } = await paymentAPI.createOrder(id);

            const options = {
                key: data.keyId,
                amount: data.amount,
                currency: data.currency,
                name: 'Coursing',
                description: data.course.title,
                order_id: data.orderId,
                prefill: { name: data.user.name, email: data.user.email },
                theme: { color: '#e94560' },
                handler: async (response) => {
                    try {
                        await paymentAPI.verifyPayment({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                            courseId: id,
                        });
                        setEnrolled(true);
                        alert('🎉 Payment successful! You are now enrolled.');
                    } catch {
                        alert('Payment verification failed. Contact support.');
                    }
                },
                modal: { ondismiss: () => setPaying(false) },
            };

            const rzp = new window.Razorpay(options);
            rzp.on('payment.failed', () => {
                alert('Payment failed. Please try again.');
                setPaying(false);
            });
            rzp.open();
        } catch (err) {
            alert(err.response?.data?.message || 'Something went wrong. Try again.');
        } finally {
            setPaying(false);
        }
    };

    if (loading) return <div className="cd-loading">Loading course details...</div>;

    if (!course) return (
        <div className="cd-not-found">
            <h2>Course not found</h2>
            <button onClick={() => navigate('/courses')}>← Back to Courses</button>
        </div>
    );

    return (
        <div className="cd-page">
            {/* Hero */}
            <div className="cd-hero">
                <div className="cd-hero-content">
                    <span className="cd-category">{course.category}</span>
                    <h1>{course.title}</h1>
                    <p className="cd-description">{course.description}</p>
                    <div className="cd-meta">
                        <span>👨‍🏫 {course.instructorName}</span>
                        <span>📊 {course.level}</span>
                        <span>🌐 {course.language}</span>
                        {course.duration > 0 && <span>⏱ {course.duration} hours</span>}
                        <span>👥 {course.students} students</span>
                    </div>
                </div>

                {/* Sticky Buy Card */}
                <div className="cd-buy-card">
                    {course.thumbnail && <img src={course.thumbnail} alt={course.title} className="cd-thumb" />}
                    <div className="cd-buy-body">
                        <div className="cd-price">
                            {course.price === 0 ? <span className="free">Free</span> : <span>₹{course.price}</span>}
                        </div>

                        {enrolled ? (
                            <div className="cd-enrolled">
                                <span>✅ You are enrolled!</span>
                                <button onClick={() => navigate('/student/my-courses')} className="btn-goto">
                                    Go to My Courses →
                                </button>
                            </div>
                        ) : (
                            <>
                                <button
                                    className="btn-buy"
                                    onClick={handleBuy}
                                    disabled={paying}
                                >
                                    {!isLoggedIn
                                        ? '🔒 Login to Enroll'
                                        : paying
                                            ? 'Processing...'
                                            : course.price === 0
                                                ? 'Enroll Free'
                                                : `💳 Buy Now — ₹${course.price}`
                                    }
                                </button>
                                {!isLoggedIn && (
                                    <p className="cd-login-hint">
                                        <button onClick={() => setModal('login')}>Login</button>
                                        {' '}or{' '}
                                        <button onClick={() => setModal('signup')}>Sign up free</button>
                                        {' '}to enroll
                                    </p>
                                )}
                            </>
                        )}

                        <ul className="cd-includes">
                            <li>✅ Lifetime access</li>
                            <li>✅ Certificate of completion</li>
                            <li>✅ Access on all devices</li>
                            {course.duration > 0 && <li>✅ {course.duration} hours of content</li>}
                        </ul>
                    </div>
                </div>
            </div>

            {/* What you'll learn */}
            <div className="cd-body container">
                <section className="cd-section">
                    <h2>About this course</h2>
                    <p>{course.description}</p>
                </section>

                <section className="cd-section">
                    <h2>Course Details</h2>
                    <div className="cd-details-grid">
                        <div><strong>Category</strong><span>{course.category}</span></div>
                        <div><strong>Level</strong><span>{course.level}</span></div>
                        <div><strong>Language</strong><span>{course.language}</span></div>
                        {course.duration > 0 && <div><strong>Duration</strong><span>{course.duration} hours</span></div>}
                        <div><strong>Instructor</strong><span>{course.instructorName}</span></div>
                        <div><strong>Students</strong><span>{course.students}</span></div>
                    </div>
                </section>
            </div>

            {modal && (
                <AuthModal
                    mode={modal}
                    onClose={() => setModal(null)}
                    onSuccess={(u) => { onAuthSuccess(u); setModal(null); }}
                    redirectTo={`/courses/${id}`}
                />
            )}
        </div>
    );
}
