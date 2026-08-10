import { useState } from 'react';
import AuthModal from '../components/AuthModal';
import './Pages.css';

function About({ onAuthSuccess }) {
    const [modal, setModal] = useState(null);
    const isLoggedIn = !!localStorage.getItem('token');

    return (
        <div className="page-container">
            <h1>About Us</h1>

            <div className="about-content">
                <section className="about-section">
                    <h2>Our Mission</h2>
                    <p>
                        At Coursing, our mission is to make quality education accessible to everyone,
                        everywhere. We believe that learning should be flexible, affordable, and empowering.
                    </p>
                </section>

                <section className="about-section">
                    <h2>Our Story</h2>
                    <p>
                        Founded with a simple idea — to connect learners with industry experts who teach
                        real-world skills. Today we serve thousands of students across the globe, offering
                        courses in technology, business, design, and more.
                    </p>
                </section>

                <section className="about-section">
                    <h2>Our Values</h2>
                    <ul>
                        <li><strong>Quality:</strong> We maintain high standards in course content and instruction.</li>
                        <li><strong>Accessibility:</strong> Learning should be affordable for everyone.</li>
                        <li><strong>Innovation:</strong> We continuously improve our platform and methods.</li>
                        <li><strong>Community:</strong> We foster a supportive learning community.</li>
                    </ul>
                </section>

                <section className="about-section">
                    <h2>Our Team</h2>
                    <p>
                        Our team consists of passionate educators, developers, and entrepreneurs committed to
                        revolutionizing online education — creating engaging, effective learning experiences.
                    </p>
                </section>
            </div>

            {/* CTA for guests */}
            {!isLoggedIn && (
                <div style={{
                    textAlign: 'center', marginTop: 48, padding: '40px 20px',
                    background: 'linear-gradient(135deg,#667eea,#764ba2)', borderRadius: 12
                }}>
                    <h2 style={{ color: '#fff', margin: '0 0 10px' }}>Join our community today</h2>
                    <p style={{ color: 'rgba(255,255,255,0.85)', margin: '0 0 22px' }}>
                        Create a free account and start learning with thousands of students worldwide.
                    </p>
                    <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <button
                            onClick={() => setModal('signup')}
                            style={{ padding: '12px 32px', background: '#fff', color: '#667eea', border: 'none', borderRadius: 7, fontWeight: 700, fontSize: 15, cursor: 'pointer' }}
                        >
                            Sign Up Free
                        </button>
                        <button
                            onClick={() => setModal('login')}
                            style={{ padding: '12px 32px', background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.6)', borderRadius: 7, fontWeight: 700, fontSize: 15, cursor: 'pointer' }}
                        >
                            Login
                        </button>
                    </div>
                </div>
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

export default About;
