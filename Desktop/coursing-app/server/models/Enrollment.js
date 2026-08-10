import mongoose from 'mongoose';

const enrollmentSchema = new mongoose.Schema(
    {
        // ── Relations ─────────────────────────────────────────────────────
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        course: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Course',
            required: true,
        },

        // ── Payment Info ──────────────────────────────────────────────────
        razorpayOrderId: { type: String, default: null },
        razorpayPaymentId: { type: String, default: null },
        razorpaySignature: { type: String, default: null },
        amount: { type: Number, required: true },
        currency: { type: String, default: 'INR' },
        paymentMethod: { type: String, default: '' }, // upi, card, netbanking

        // ── Status ────────────────────────────────────────────────────────
        paymentStatus: {
            type: String,
            enum: ['pending', 'paid', 'failed', 'refunded'],
            default: 'pending',
        },

        // ── Progress Tracking ─────────────────────────────────────────────
        progress: { type: Number, default: 0, min: 0, max: 100 },
        completedLessons: { type: [mongoose.Schema.Types.ObjectId], default: [] },
        lastAccessedLesson: { type: mongoose.Schema.Types.ObjectId, default: null },
        isCompleted: { type: Boolean, default: false },
        completedAt: { type: Date, default: null },

        // ── Certificate ───────────────────────────────────────────────────
        certificateIssued: { type: Boolean, default: false },
        certificateUrl: { type: String, default: '' },
        certificateIssuedAt: { type: Date, default: null },

        // ── Refund ────────────────────────────────────────────────────────
        refundRequested: { type: Boolean, default: false },
        refundReason: { type: String, default: '' },
        refundedAt: { type: Date, default: null },

        enrolledAt: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

// ── Prevent duplicate enrollments ─────────────────────────────────────────
enrollmentSchema.index({ student: 1, course: 1 }, { unique: true });
enrollmentSchema.index({ student: 1, paymentStatus: 1 });
enrollmentSchema.index({ course: 1 });
enrollmentSchema.index({ enrolledAt: -1 });

export default mongoose.model('Enrollment', enrollmentSchema);
