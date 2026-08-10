import { useState, useEffect } from 'react';
import { courseAPI } from '../../services/api';
import '../../styles/InstructorPages.css';

const emptyForm = { name: '', description: '', category: '', price: '', level: 'Beginner', language: 'English', duration: '', thumbnail: '' };

export default function MyCourses() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState(emptyForm);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        courseAPI.getMy()
            .then(res => setCourses(res.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setMessage('');
        try {
            const res = await courseAPI.create({
                title: form.name,
                description: form.description,
                category: form.category,
                price: form.price,
                level: form.level,
                language: form.language,
                duration: form.duration,
                thumbnail: form.thumbnail,
            });
            setCourses(prev => [res.data.course, ...prev]);
            setIsError(false);
            setMessage('✅ Course submitted for review! Admin will review and publish it.');
            setForm(emptyForm);
            setShowForm(false);
        } catch (err) {
            setIsError(true);
            setMessage(err.response?.data?.message || 'Failed to create course.');
        } finally {
            setSubmitting(false);
        }
    };

    const badgeClass = (s) => s === 'Published' ? 'published' : s === 'Under Review' ? 'pending-review' : 'pending-review';

    return (
        <div className="instructor-page">
            <div className="page-header">
                <h1>My Courses</h1>
                <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
                    {showForm ? '❌ Cancel' : '➕ Create New Course'}
                </button>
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

            {/* Create Form */}
            {showForm && (
                <div className="create-course-form">
                    <h2>Create New Course</h2>
                    <form onSubmit={handleCreate}>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Course Name *</label>
                                <input name="name" value={form.name} onChange={handleChange} placeholder="Enter course name" required />
                            </div>
                            <div className="form-group">
                                <label>Category *</label>
                                <select name="category" value={form.category} onChange={handleChange} required>
                                    <option value="">Select category</option>
                                    <option>Programming</option><option>Design</option><option>Data Science</option>
                                    <option>AI/ML</option><option>Mobile</option><option>Business</option><option>Marketing</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Price (USD) *</label>
                                <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="29.99" step="0.01" min="0" required />
                            </div>
                            <div className="form-group">
                                <label>Level</label>
                                <select name="level" value={form.level} onChange={handleChange}>
                                    <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Duration (hrs)</label>
                                <input type="number" name="duration" value={form.duration} onChange={handleChange} placeholder="e.g. 10" min="1" />
                            </div>
                        </div>
                        <div className="form-group full-width">
                            <label>Thumbnail URL</label>
                            <input name="thumbnail" value={form.thumbnail} onChange={handleChange} placeholder="https://..." />
                        </div>
                        <div className="form-group full-width">
                            <label>Description *</label>
                            <textarea name="description" value={form.description} onChange={handleChange} rows="4" placeholder="Describe your course..." required />
                        </div>
                        <div className="form-actions">
                            <button type="submit" className="btn-success" disabled={submitting}>
                                {submitting ? 'Submitting...' : '✅ Submit for Review'}
                            </button>
                            <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Courses List */}
            <div className="courses-list">
                {loading ? (
                    <p style={{ padding: 20, color: '#7f8c8d' }}>Loading your courses...</p>
                ) : courses.length === 0 ? (
                    <div className="empty-state">
                        <p>No courses yet. Create your first course!</p>
                    </div>
                ) : (
                    <div className="courses-grid">
                        {courses.map(course => (
                            <div key={course._id} className="course-card">
                                <div className="course-header">
                                    <h3>{course.title}</h3>
                                    <span className={`status-badge ${badgeClass(course.status)}`}>{course.status}</span>
                                </div>
                                <p style={{ fontSize: 13, color: '#7f8c8d', margin: '8px 0' }}>
                                    {course.description.slice(0, 80)}...
                                </p>
                                <div className="course-stats">
                                    <div className="stat">
                                        <span className="stat-label">Category</span>
                                        <span className="stat-value">{course.category}</span>
                                    </div>
                                    <div className="stat">
                                        <span className="stat-label">Price</span>
                                        <span className="stat-value">${course.price}</span>
                                    </div>
                                    <div className="stat">
                                        <span className="stat-label">Level</span>
                                        <span className="stat-value">{course.level}</span>
                                    </div>
                                </div>
                                {course.status === 'Published' && (
                                    <div style={{ marginTop: 10, padding: '8px 12px', background: '#d4edda', borderRadius: 6, fontSize: 13, color: '#155724', fontWeight: 600 }}>
                                        🌐 Live — students can now enroll
                                    </div>
                                )}
                                {course.status === 'Rejected' && (
                                    <div style={{ marginTop: 10, padding: '8px 12px', background: '#f8d7da', borderRadius: 6, fontSize: 13, color: '#721c24', fontWeight: 600 }}>
                                        ❌ Rejected by admin. Edit and resubmit.
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
