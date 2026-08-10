import mongoose from 'mongoose';

// ── Sub-schema: Curriculum Section ────────────────────────────────────────
const lessonSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    videoUrl: { type: String, default: '' },   // Cloudinary or YouTube
    duration: { type: Number, default: 0 },    // in minutes
    isFree: { type: Boolean, default: false },// preview lesson
    order: { type: Number, default: 0 },
}, { _id: true });

const sectionSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
    lessons: [lessonSchema],
}, { _id: true });

// ── Main Course Schema ─────────────────────────────────────────────────────
const courseSchema = new mongoose.Schema(
    {
        // ── Core Info ─────────────────────────────────────────────────────
        title: {
            type: String,
            required: [true, 'Course title is required'],
            trim: true,
            maxlength: [120, 'Title cannot exceed 120 characters'],
        },
        slug: {
            type: String,
            unique: true,
            lowercase: true,
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Course description is required'],
        },
        shortDescription: {
            type: String,
            maxlength: [200, 'Short description cannot exceed 200 characters'],
            default: '',
        },

        // ── Categorization ─────────────────────────────────────────────────
        category: {
            type: String,
            required: [true, 'Category is required'],
            enum: ['Programming', 'Design', 'Data Science', 'AI/ML', 'Mobile', 'Business', 'Marketing', 'Other'],
        },
        subCategory: {
            type: String,
            default: '',
        },
        tags: {
            type: [String],
            default: [],
        },
        level: {
            type: String,
            enum: ['Beginner', 'Intermediate', 'Advanced'],
            default: 'Beginner',
        },
        language: {
            type: String,
            default: 'English',
        },

        // ── Pricing ────────────────────────────────────────────────────────
        price: {
            type: Number,
            required: [true, 'Price is required'],
            min: [0, 'Price cannot be negative'],
        },
        originalPrice: {
            type: Number,
            default: 0,            // for showing discount
        },
        currency: {
            type: String,
            default: 'INR',
        },
        isFree: {
            type: Boolean,
            default: false,
        },

        // ── Media ──────────────────────────────────────────────────────────
        thumbnail: {
            type: String,
            default: '',           // Cloudinary URL
        },
        thumbnailPublicId: {
            type: String,
            default: '',           // for Cloudinary deletion
        },
        previewVideo: {
            type: String,
            default: '',           // trailer video URL
        },

        // ── Instructor ─────────────────────────────────────────────────────
        instructor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        instructorName: {
            type: String,
            required: true,
        },

        // ── Curriculum ─────────────────────────────────────────────────────
        curriculum: {
            type: [sectionSchema],
            default: [],
        },
        totalLessons: {
            type: Number,
            default: 0,
        },
        duration: {
            type: Number,
            default: 0,            // total hours
        },

        // ── Requirements & Outcomes ────────────────────────────────────────
        requirements: {
            type: [String],
            default: [],
        },
        whatYouLearn: {
            type: [String],
            default: [],
        },
        targetAudience: {
            type: [String],
            default: [],
        },

        // ── Status & Visibility ────────────────────────────────────────────
        status: {
            type: String,
            enum: ['Draft', 'Under Review', 'Published', 'Rejected', 'Archived'],
            default: 'Draft',
        },
        isPublic: {
            type: Boolean,
            default: false,
        },
        rejectionReason: {
            type: String,
            default: '',
        },
        publishedAt: {
            type: Date,
            default: null,
        },

        // ── Stats ──────────────────────────────────────────────────────────
        studentsCount: {
            type: Number,
            default: 0,
        },
        rating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },
        reviewsCount: {
            type: Number,
            default: 0,
        },
        totalRevenue: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

// ── Indexes ─────────────────────────────────────────────────────────────────
courseSchema.index({ instructor: 1 });
courseSchema.index({ status: 1, isPublic: 1 });
courseSchema.index({ category: 1 });
courseSchema.index({ slug: 1 });
courseSchema.index({ createdAt: -1 });
courseSchema.index({ title: 'text', description: 'text', tags: 'text' }); // full-text search

// ── Auto-generate slug from title ─────────────────────────────────────────
courseSchema.pre('save', function (next) {
    if (this.isModified('title') && !this.slug) {
        this.slug = this.title
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim('-') +
            '-' + Date.now();
    }
    if (this.price === 0) this.isFree = true;
    if (this.status === 'Published') this.isPublic = true;
    next();
});

export default mongoose.model('Course', courseSchema);
