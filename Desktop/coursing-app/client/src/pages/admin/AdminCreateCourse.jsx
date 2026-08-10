import { useState } from 'react';
import { adminAPI } from '../../services/api';
import '../../styles/AdminPages.css';

const empty = {
    title: '', category: '', level: 'Beginner', price: '',
    description: '', thumbnail: '', duration: '', language: 'English', publishNow: false
};

export default function AdminCreateCourse() {
    const [form, setForm] = useState(empty);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        try {
            // ensure publishNow is a real boolean
            await adminAPI.createCourse({ ...form, publishNow: Boolean(form.publishNow) });
            setIsError(false);
            setMessage(`✅ Course "${form.title}" ${form.publishNow ? 'created and published publicly!' : 'saved as draft.'}`);
            setForm(empty);
        } catch (err) {
            setIsError(true);
            setMessage(err.response?.data?.message || 'Failed to create course. Make sure the server is running.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-page">
            <div className="page-header">
                <div>
                    <h1>Create Course</h1>
                    <p>Create a new course as admin and optionally publish it publicly immediately</p>
                </div>
            </div>

            {message && (
                <div style={{
                    background: isError ? '#f8d7da' : '#d4edda',
                    color: isError ? '#721c24' : '#155724',
                    padding: '14px 18px', borderRadius: 8, marginBottom: 20, fontWeight: 600, fontSize: 14
                }}>
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="form-section">
                    <h2>Basic Information</h2>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Course Title *</label>
                            <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Complete React Course 2024" required />
                        </div>
                        <div className="form-group">
                            <label>Category *</label>
                            <select name="category" value={form.category} onChange={handleChange} required>
                                <option value="">Select category</option>
                                <option>Programming</option>
                                <option>Design</option>
                                <option>Data Science</option>
                                <option>AI/ML</option>
                                <option>Mobile</option>
                                <option>Business</option>
                                <option>Marketing</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Level</label>
                            <select name="level" value={form.level} onChange={handleChange}>
                                <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Price (USD) *</label>
                            <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="49.99" step="0.01" min="0" required />
                        </div>
                        <div className="form-group">
                            <label>Duration (hours)</label>
                            <input type="number" name="duration" value={form.duration} onChange={handleChange} placeholder="e.g. 24" min="1" />
                        </div>
                        <div className="form-group">
                            <label>Language</label>
                            <select name="language" value={form.language} onChange={handleChange}>
                                <option>English</option><option>Spanish</option><option>French</option><option>Hindi</option><option>Other</option>
                            </select>
                        </div>
                        <div className="form-group full">
                            <label>Thumbnail URL</label>
                            <input name="thumbnail" value={form.thumbnail} onChange={handleChange} placeholder="https://example.com/image.jpg" />
                        </div>
                        <div className="form-group full">
                            <label>Course Description *</label>
                            <textarea name="description" value={form.description} onChange={handleChange} rows="6" placeholder="Describe the course..." required />
                        </div>
                    </div>
                </div>

                <div className="form-section">
                    <h2>Publishing</h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <input
                            type="checkbox" id="publishNow" name="publishNow"
                            checked={form.publishNow} onChange={handleChange}
                            style={{ width: 18, height: 18, cursor: 'pointer' }}
                        />
                        <label htmlFor="publishNow" style={{ fontSize: 15, fontWeight: 600, cursor: 'pointer', textTransform: 'none', letterSpacing: 0 }}>
                            🌐 Publish this course publicly on the frontend immediately
                        </label>
                    </div>
                    <p style={{ fontSize: 13, color: '#7f8c8d', marginTop: 8 }}>
                        If unchecked, the course will be saved as a Draft (not visible to students).
                    </p>
                    <div className="form-actions">
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? 'Creating...' : form.publishNow ? '🌐 Create & Publish' : '💾 Save as Draft'}
                        </button>
                        <button type="button" className="btn-secondary" onClick={() => setForm(empty)}>
                            Clear Form
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
