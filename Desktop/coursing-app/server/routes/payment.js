import express from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';
import { authenticate } from '../middleware/auth.js';
import { sendEnrollmentEmail } from '../utils/email.js';

const router = express.Router();

// Lazy-initialize so missing/placeholder keys don't crash the server on startup
const getRazorpay = () => {
    const keyId = process.env.RAZORPAY_KEY_ID || '';
    const keySecret = process.env.RAZORPAY_KEY_SECRET || '';
    if (!keyId || keyId.includes('XXXX') || !keySecret || keySecret.includes('XXXX')) {
        throw new Error('Razorpay keys not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to your .env file.');
    }
    return new Razorpay({ key_id: keyId, key_secret: keySecret });
};

// ── Create Razorpay order ────────────────────────────────────────────────────
router.post('/create-order', authenticate, async (req, res) => {
    try {
        const { courseId } = req.body;
        const course = await Course.findById(courseId);
        if (!course) return res.status(404).json({ message: 'Course not found' });
        if (course.status !== 'Published') return res.status(400).json({ message: 'Course not available' });

        // Check already enrolled
        const existing = await Enrollment.findOne({ student: req.user._id, course: courseId });
        if (existing && existing.status === 'paid') {
            return res.status(400).json({ message: 'Already enrolled in this course' });
        }

        // Razorpay expects amount in paise (INR). If price is in USD, convert.
        // Using 1 USD = 83 INR approx; or treat price directly as INR
        const amountInPaise = Math.round(course.price * 100); // paise

        const order = await getRazorpay().orders.create({
            amount: amountInPaise,
            currency: 'INR',
            receipt: `receipt_${Date.now()}`,
            notes: { courseId: course._id.toString(), userId: req.user._id.toString() },
        });

        // Save pending enrollment
        await Enrollment.findOneAndUpdate(
            { student: req.user._id, course: courseId },
            { student: req.user._id, course: courseId, razorpayOrderId: order.id, amount: course.price, status: 'pending' },
            { upsert: true, new: true }
        );

        res.json({
            orderId: order.id,
            amount: order.amount,
            currency: order.currency,
            keyId: process.env.RAZORPAY_KEY_ID,
            course: { title: course.title, price: course.price },
            user: { name: req.user.name, email: req.user.email },
        });
    } catch (err) {
        console.error('Payment create-order error:', err.message);
        const status = err.message.includes('not configured') ? 503 : 500;
        res.status(status).json({ message: err.message });
    }
});

// ── Verify payment & enroll ──────────────────────────────────────────────────
router.post('/verify', authenticate, async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, courseId } = req.body;

        const body = razorpay_order_id + '|' + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest('hex');

        if (expectedSignature !== razorpay_signature) {
            return res.status(400).json({ message: 'Payment verification failed' });
        }

        // Mark enrollment as paid
        const enrollment = await Enrollment.findOneAndUpdate(
            { student: req.user._id, course: courseId },
            {
                razorpayPaymentId: razorpay_payment_id,
                razorpaySignature: razorpay_signature,
                status: 'paid',
                enrolledAt: new Date(),
            },
            { new: true }
        );

        if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' });

        // Increment course student count
        await Course.findByIdAndUpdate(courseId, { $inc: { students: 1 } });

        // Send confirmation email
        const course = await Course.findById(courseId);
        try {
            await sendEnrollmentEmail(req.user.email, req.user.name, course.title, course.price);
        } catch (emailErr) {
            console.warn('Email send failed:', emailErr.message);
        }

        res.json({ message: 'Payment verified. Enrolled successfully!', enrollment });
    } catch (err) {
        console.error('Payment verify error:', err);
        res.status(500).json({ message: 'Verification failed', error: err.message });
    }
});

// ── Check enrollment status ──────────────────────────────────────────────────
router.get('/enrollment/:courseId', authenticate, async (req, res) => {
    try {
        const enrollment = await Enrollment.findOne({
            student: req.user._id,
            course: req.params.courseId,
            status: 'paid',
        });
        res.json({ enrolled: !!enrollment });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// ── Student: get all my enrolled courses ───────────────────────────────────
router.get('/my-enrollments', authenticate, async (req, res) => {
    try {
        const enrollments = await Enrollment.find({ student: req.user._id, status: 'paid' })
            .populate('course')
            .sort({ enrolledAt: -1 });
        res.json(enrollments);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

export default router;
