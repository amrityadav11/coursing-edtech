import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
    {
        // ── Relations ─────────────────────────────────────────────────────
        course: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Course',
            required: true,
        },
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },

        // ── Review Content ─────────────────────────────────────────────────
        rating: {
            type: Number,
            required: [true, 'Rating is required'],
            min: 1,
            max: 5,
        },
        title: {
            type: String,
            trim: true,
            maxlength: 100,
            default: '',
        },
        comment: {
            type: String,
            required: [true, 'Review comment is required'],
            trim: true,
            maxlength: 1000,
        },

        // ── Instructor Reply ───────────────────────────────────────────────
        instructorReply: {
            text: { type: String, default: '' },
            repliedAt: { type: Date, default: null },
        },

        // ── Moderation ────────────────────────────────────────────────────
        isApproved: { type: Boolean, default: true },
        isHidden: { type: Boolean, default: false },

        // ── Helpful votes ──────────────────────────────────────────────────
        helpfulCount: { type: Number, default: 0 },
        helpfulBy: { type: [mongoose.Schema.Types.ObjectId], default: [] },
    },
    { timestamps: true }
);

// One review per student per course
reviewSchema.index({ course: 1, student: 1 }, { unique: true });
reviewSchema.index({ course: 1, rating: -1 });

// Auto-update course average rating after save
reviewSchema.post('save', async function () {
    const Course = mongoose.model('Course');
    const stats = await mongoose.model('Review').aggregate([
        { $match: { course: this.course, isHidden: false } },
        { $group: { _id: '$course', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
    ]);
    if (stats.length > 0) {
        await Course.findByIdAndUpdate(this.course, {
            rating: Math.round(stats[0].avgRating * 10) / 10,
            reviewsCount: stats[0].count,
        });
    }
});

export default mongoose.model('Review', reviewSchema);
