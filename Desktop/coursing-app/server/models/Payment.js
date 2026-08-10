import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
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
        enrollment: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Enrollment',
            default: null,
        },

        // ── Razorpay Details ───────────────────────────────────────────────
        razorpayOrderId: { type: String, required: true, unique: true },
        razorpayPaymentId: { type: String, default: null },
        razorpaySignature: { type: String, default: null },

        // ── Amount ────────────────────────────────────────────────────────
        amount: { type: Number, required: true }, // in INR
        amountInPaise: { type: Number, required: true }, // for Razorpay
        currency: { type: String, default: 'INR' },

        // ── Payment Method ────────────────────────────────────────────────
        method: {
            type: String,
            enum: ['upi', 'card', 'netbanking', 'wallet', 'emi', 'free', 'other'],
            default: 'other',
        },

        // ── Status ────────────────────────────────────────────────────────
        status: {
            type: String,
            enum: ['created', 'authorized', 'captured', 'failed', 'refunded'],
            default: 'created',
        },

        // ── Receipts & Notes ──────────────────────────────────────────────
        receipt: { type: String, default: '' },
        notes: { type: mongoose.Schema.Types.Mixed, default: {} },
        failureReason: { type: String, default: '' },

        // ── Refund ────────────────────────────────────────────────────────
        refundId: { type: String, default: null },
        refundAmount: { type: Number, default: 0 },
        refundedAt: { type: Date, default: null },

        // ── Platform commission ───────────────────────────────────────────
        platformFee: { type: Number, default: 0 },   // 30% of amount
        instructorEarning: { type: Number, default: 0 },   // 70% of amount

        capturedAt: { type: Date, default: null },
    },
    { timestamps: true }
);

paymentSchema.index({ student: 1 });
paymentSchema.index({ course: 1 });
paymentSchema.index({ razorpayOrderId: 1 });
paymentSchema.index({ status: 1 });
paymentSchema.index({ createdAt: -1 });

export default mongoose.model('Payment', paymentSchema);
