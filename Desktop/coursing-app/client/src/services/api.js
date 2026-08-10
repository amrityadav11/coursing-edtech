import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// ── Auth ──────────────────────────────────────────────────────────────────
export const authAPI = {
    signup: (data) => api.post('/auth/signup', data),
    login: (data) => api.post('/auth/login', data),
};

// ── Courses (public + instructor) ─────────────────────────────────────────
export const courseAPI = {
    getPublic: (params) => api.get('/courses/public', { params }),
    getMy: () => api.get('/courses/my'),
    create: (data) => api.post('/courses', data),
    update: (id, d) => api.put(`/courses/${id}`, d),
};

// ── Payment / Enrollment ─────────────────────────────────────────────────
export const paymentAPI = {
    createOrder: (courseId) => api.post('/payment/create-order', { courseId }),
    verifyPayment: (data) => api.post('/payment/verify', data),
    checkEnrollment: (courseId) => api.get(`/payment/enrollment/${courseId}`),
    myEnrollments: () => api.get('/payment/my-enrollments'),
};

// ── Admin ─────────────────────────────────────────────────────────────────
export const adminAPI = {
    getStats: () => api.get('/admin/stats'),
    getUsers: (params) => api.get('/admin/users', { params }),
    deleteUser: (id) => api.delete(`/admin/users/${id}`),
    getInstructors: () => api.get('/admin/instructors'),
    getCourses: (params) => api.get('/admin/courses', { params }),
    createCourse: (data) => api.post('/admin/courses', data),
    updateCourseStatus: (id, status) => api.patch(`/admin/courses/${id}/status`, { status }),
    deleteCourse: (id) => api.delete(`/admin/courses/${id}`),
    uploadThumbnail: (formData) => api.post('/admin/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
};

export default api;
