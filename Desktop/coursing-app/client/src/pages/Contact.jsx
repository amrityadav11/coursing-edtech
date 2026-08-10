import { useState } from 'react';
import AuthModal from '../components/AuthModal';
import './Pages.css';

function Contact({ onAuthSuccess }) {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [submitted, setSubmitted] = useState(false);
    const [modal, setModal] = useState(null);
    const isLoggedIn = !!localStorage.getItem('token');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            setFormData({ name: '', email: '', subject: '', message: '' });
            setSubmitted(false);
        }, 3000);
    };

    return (
        <div className="page-container">
            <h1>Contact Us</h1>
            <p className="section-subtitle">We'd love to hear from you. Get in touch with us today!</p>

            <div className="contact-container">
                {/* Info */}
                <div className="contact-info">
                    {[
                        { title: '📧 Email', text: 'support@coursing.com' },
                        { title: '📞 Phone', text: '+1 (800) 123-4567' },
                        { title: '📍 Address', text: '123 Learning Street, Education City' },
                        { title: '🕐 Business Hours', text: 'Mon – Fri: 9 AM – 6 PM EST' },
                    ].map((item, i) => (
                        <div key={i} className="info-item">
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </div>
                    ))}

                    {/* CTA for guests inside contact info */}
                    {!isLoggedIn && (
                        <div style={{ marginTop: 24, padding: '20px', background: 'linear-gradient(135deg,#667eea,#764ba2)', borderRadius: 10, textAlign: 'center' }}>
                            <p style={{ color: '#fff', fontWeight: 600, margin: '0 0 12px', fontSize: 15 }}>
                                Want to start learning?
                            </p>
                            <button
                                onClick={() => setModal('signup')}
                                style={{ padding: '10px 24px', background: '#fff', color: '#667eea', border: 'none', borderRadius: 6, fontWeight: 700, fontSize: 14, cursor: 'pointer', width: '100%' }}
                            >
                                Sign Up Free
                            </button>
                        </div>
                    )}
                </div>

                {/* Form */}
                <form className="contact-form" onSubmit={handleSubmit}>
                    {submitted && (
                        <div className="success-message">
                            ✅ Thank you! We'll get back to you soon.
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="subject">Subject</label>
                        <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} required />
                    </div>
                    <button type="submit" className="submit-btn">Send Message</button>
                </form>
            </div>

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

export default Contact;
