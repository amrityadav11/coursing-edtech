import express from 'express';
import User from '../models/User.js';
import Course from '../models/Course.js';
import { authenticate, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// All admin routes require auth + admin role
router.use(authenticate, adminOnly);

// ─── DASHBOARD STATS ───────────────────────────────────────────────────────
router.get('/stats', async (req, res) => {
    try {
        const [totalUsers, totalInstructors, totalStudents, totalCourses, publishedCourses, pendingRequests] = await Promise.all([
            User.countDocuments(),
            User.countDocuments({ role: 'instructor' }),
            User.countDocuments({ role: 'student' }),
            Course.countDocuments(),
            Course.countDocuments({ status: 'Published' }),
            Course.countDocuments({ status: 'Under Review' }),
        ]);

        // Recent activity = last 5 users + last 5 courses
        const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5).select('name email role createdAt');
        const recentCourses = await Course.find().sort({ createdAt: -1 }).limit(5).select('title status instructorName createdAt');

        res.json({
            totalUsers,
            totalInstructors,
            totalStudents,
            totalCourses,
            publishedCourses,
            pendingRequests,
            recentUsers,
            recentCourses
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// ─── USERS ─────────────────────────────────────────────────────────────────
router.get('/users', async (req, res) => {
    try {
        const { role, search } = req.query;
        const query = {};
        if (role && role !== 'all') query.role = role;
        if (search) query.$or = [
            { name: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } }
        ];
        const users = await User.find(query).select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

router.delete('/users/:id', async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: 'User deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// ─── INSTRUCTORS ────────────────────────────────────────────────────────────
router.get('/instructors', async (req, res) => {
    try {
        const instructors = await User.find({ role: 'instructor' }).select('-password').sort({ createdAt: -1 });
        // Attach course count per instructor
        const result = await Promise.all(instructors.map(async (ins) => {
            const courseCount = await Course.countDocuments({ instructor: ins._id });
            return { ...ins.toObject(), courseCount };
        }));
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// ─── COURSES ────────────────────────────────────────────────────────────────
router.get('/courses', async (req, res) => {
    try {
        const { status, search } = req.query;
        const query = {};
        if (status && status !== 'all') query.status = status;
        if (search) query.$or = [
            { title: { $regex: search, $options: 'i' } },
            { instructorName: { $regex: search, $options: 'i' } }
        ];
        const courses = await Course.find(query).sort({ createdAt: -1 });
        res.json(courses);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Create course (admin)
router.post('/courses', async (req, res) => {
    try {
        const { title, description, category, level, price, language, duration, thumbnail, publishNow } = req.body;

        const course = new Course({
            title,
            description,
            category,
            level: level || 'Beginner',
            price: parseFloat(price),
            language: language || 'English',
            duration: parseInt(duration) || 0,
            thumbnail: thumbnail || '',
            instructor: req.user._id,
            instructorName: req.user.name,
            status: publishNow ? 'Published' : 'Draft',
            isPublic: !!publishNow
        });

        await course.save();
        res.status(201).json({ message: 'Course created', course });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Update course status (publish / reject / etc.)
router.patch('/courses/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        const isPublic = status === 'Published';
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            { status, isPublic },
            { new: true }
        );
        if (!course) return res.status(404).json({ message: 'Course not found' });
        res.json({ message: `Course ${status}`, course });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

router.delete('/courses/:id', async (req, res) => {
    try {
        await Course.findByIdAndDelete(req.params.id);
        res.json({ message: 'Course deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

export default router;
