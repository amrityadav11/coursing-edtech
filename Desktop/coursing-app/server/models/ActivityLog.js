import mongoose from 'mongoose';

const activityLogSchema = new mongoose.Schema(
    {
        // ── Who ───────────────────────────────────────────────────────────
        actor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null,   // null = system
        },
        actorName: { type: String, default: 'System' },
        actorRole: { type: String, enum: ['student', 'instructor', 'admin', 'system'], default: 'system' },

        // ── What ──────────────────────────────────────────────────────────
        action: {
            type: String,
            required: true,
            enum: [
                // Auth
                'user_signup', 'user_login', 'user_logout', 'password_reset',
                // Courses
                'course_created', 'course_submitted', 'course_published',
                'course_rejected', 'course_updated', 'course_deleted', 'course_archived',
                // Enrollment
                'student_enrolled', 'enrollment_refunded',
                // Payment
                'payment_created', 'payment_captured', 'payment_failed', 'payment_refunded',
                // Users
                'user_updated', 'user_deleted', 'user_activated', 'user_deactivated',
                // Reviews
                'review_posted', 'review_deleted',
                // Admin
                'admin_login', 'admin_action',
                // System
                'system_backup', 'system_error',
            ],
        },
        description: { type: String, required: true },

        // ── Target object ─────────────────────────────────────────────────
        targetModel: {
            type: String,
            enum: ['User', 'Course', 'Enrollment', 'Payment', 'Review', null],
            default: null,
        },
        targetId: {
            type: mongoose.Schema.Types.ObjectId,
            default: null,
        },

        // ── Request Info ──────────────────────────────────────────────────
        ipAddress: { type: String, default: '' },
        userAgent: { type: String, default: '' },

        // ── Level ─────────────────────────────────────────────────────────
        level: {
            type: String,
            enum: ['info', 'success', 'warning', 'error'],
            default: 'info',
        },

        // ── Extra data ────────────────────────────────────────────────────
        metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
    },
    { timestamps: true }
);

activityLogSchema.index({ actor: 1, createdAt: -1 });
activityLogSchema.index({ action: 1 });
activityLogSchema.index({ level: 1 });
activityLogSchema.index({ createdAt: -1 });

export default mongoose.model('ActivityLog', activityLogSchema);
