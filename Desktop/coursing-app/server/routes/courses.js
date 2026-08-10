import express from 'express';
import Course from '../models/Course.js';
import { authenticate, instructorOrAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public: get all published courses (for student frontend)
router.get('/public', async (req, res) => {
    try {
        const courses = await Course.find({ status: 'Published', isPublic: true })
            .select('-instructor')
            .sort({ createdAt: -1 });
        res.json(courses);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Instructor: get own courses
router.get('/my', authenticate, instructorOrAdmin, async (req, res) => {
    try {
        const courses = await Course.find({ instructor: req.user._id }).sort({ createdAt: -1 });
        res.json(courses);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Instructor: submit new course for review
router.post('/', authenticate, instructorOrAdmin, async (req, res) => {
    try {
        const { title, description, category, level, price, language, duration, thumbnail } = req.body;

        if (!title || !description || !category || price === undefined) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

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
            status: 'Under Review',
            isPublic: false
        });

        await course.save();
        res.status(201).json({ message: 'Course submitted for review', course });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Instructor: update own course (only if Draft or Rejected)
router.put('/:id', authenticate, instructorOrAdmin, async (req, res) => {
    try {
        const course = await Course.findOne({ _id: req.params.id, instructor: req.user._id });
        if (!course) return res.status(404).json({ message: 'Course not found' });
        if (course.status === 'Published') {
            return res.status(400).json({ message: 'Cannot edit a published course' });
        }
        const updates = ['title', 'description', 'category', 'level', 'price', 'language', 'duration', 'thumbnail'];
        updates.forEach(field => { if (req.body[field] !== undefined) course[field] = req.body[field]; });
        course.status = 'Under Review';
        await course.save();
        res.json({ message: 'Course updated and resubmitted', course });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

export default router;
