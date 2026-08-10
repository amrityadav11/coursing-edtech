import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
    {
        // ── Recipient ─────────────────────────────────────────────────────
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },

        // ── Content ───────────────────────────────────────────────────────
        type: {
            type: String,
            enum: [
                'enrollment',        // student enrolled in a course
                'payment_success',   // payment confirmed
                'payment_failed',    // payment failed
                'course_published',  // instructor: course went live
                'course_rejected',   // instructor: course rejected
                'course_review',     // instructor: admin review request
                'new_review',        // instructor: student left a review
                'certificate',       // student: certificate issued
                'welcome',           // new user welcome
                'refund',            // refund processed
                'admin_message',     // admin broadcast
            ],
            required: true,
        },
        title: { type: String, required: true },
        message: { type: String, required: true },

        // ── Reference ─────────────────────────────────────────────────────
        refModel: {
            type: String,
            enum: ['Course', 'Enrollment', 'Payment', 'Review', null],
            default: null,
        },
        refId: {
            type: mongoose.Schema.Types.ObjectId,
            default: null,
        },

        // ── State ─────────────────────────────────────────────────────────
        isRead: { type: Boolean, default: false },
        readAt: { type: Date, default: null },
        link: { type: String, default: '' }, // frontend URL to navigate
    },
    { timestamps: true }
);

notificationSchema.index({ user: 1, isRead: 1 });
notificationSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model('Notification', notificationSchema);
