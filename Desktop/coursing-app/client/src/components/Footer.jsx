import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="footer-container">
                    {/* Brand */}
                    <div className="footer-brand">
                        <h2 className="footer-logo">Coursing</h2>
                        <p>Empowering learners worldwide with quality education from expert instructors.</p>
                        <div className="footer-social">
                            <a href="#" aria-label="Twitter">𝕏</a>
                            <a href="#" aria-label="LinkedIn">in</a>
                            <a href="#" aria-label="YouTube">▶</a>
                            <a href="#" aria-label="Instagram">📷</a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-col">
                        <h4>Explore</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/courses">Browse Courses</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="footer-col">
                        <h4>Categories</h4>
                        <ul>
                            <li><Link to="/courses?category=Programming">Programming</Link></li>
                            <li><Link to="/courses?category=Design">Design</Link></li>
                            <li><Link to="/courses?category=Data Science">Data Science</Link></li>
                            <li><Link to="/courses?category=AI/ML">AI / ML</Link></li>
                            <li><Link to="/courses?category=Business">Business</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="footer-col">
                        <h4>Support</h4>
                        <ul>
                            <li><a href="#">Help Center</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms of Service</a></li>
                            <li><a href="#">Refund Policy</a></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="footer-col">
                        <h4>Contact</h4>
                        <ul className="footer-contact">
                            <li>📧 support@coursing.com</li>
                            <li>📞 +1 (800) 123-4567</li>
                            <li>📍 123 Learning Street,<br />Education City, EC 12345</li>
                            <li>🕐 Mon–Fri: 9 AM – 6 PM EST</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="footer-bottom">
                <div className="footer-container footer-bottom-inner">
                    <p>© {year} Coursing. All rights reserved.</p>
                    <div className="footer-payments">
                        <span title="Razorpay">💳 Razorpay</span>
                        <span title="UPI">🇮🇳 UPI</span>
                        <span title="Visa">VISA</span>
                        <span title="Mastercard">MC</span>
                        <span title="Net Banking">Net Banking</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
