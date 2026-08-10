import mongoose from 'mongoose';

const wishlistSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true,    // one wishlist per student
        },
        courses: [
            {
                course: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Course',
                    required: true,
                },
                addedAt: { type: Date, default: Date.now },
            },
        ],
    },
    { timestamps: true }
);

wishlistSchema.index({ student: 1 });

export default mongoose.model('Wishlist', wishlistSchema);
