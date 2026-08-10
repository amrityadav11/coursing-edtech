import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Category name is required'],
            unique: true,
            trim: true,
        },
        slug: {
            type: String,
            unique: true,
            lowercase: true,
            trim: true,
        },
        description: { type: String, default: '' },
        icon: { type: String, default: '📚' },  // emoji or icon class
        image: { type: String, default: '' },    // Cloudinary URL
        color: { type: String, default: '#3498db' },

        // ── Hierarchy ─────────────────────────────────────────────────────
        parent: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Category',
            default: null,
        },
        isSubCategory: { type: Boolean, default: false },

        // ── Stats ─────────────────────────────────────────────────────────
        coursesCount: { type: Number, default: 0 },

        isActive: { type: Boolean, default: true },
        order: { type: Number, default: 0 }, // display order
    },
    { timestamps: true }
);

categorySchema.index({ slug: 1 });
categorySchema.index({ parent: 1 });

categorySchema.pre('save', function (next) {
    if (!this.slug) {
        this.slug = this.name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
    }
    next();
});

export default mongoose.model('Category', categorySchema);
