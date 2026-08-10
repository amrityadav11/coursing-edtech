import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';

const userSchema = new mongoose.Schema(
    {
        // ── Basic Info ────────────────────────────────────────────────────
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            minlength: [2, 'Name must be at least 2 characters'],
            maxlength: [60, 'Name cannot exceed 60 characters'],
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            minlength: [6, 'Password must be at least 6 characters'],
        },
        role: {
            type: String,
            enum: ['student', 'instructor', 'admin'],
            default: 'student',
        },

        // ── Profile ───────────────────────────────────────────────────────
        avatar: {
            type: String,
            default: '',          // Cloudinary URL
        },
        phone: {
            type: String,
            default: '',
        },
        bio: {
            type: String,
            maxlength: [500, 'Bio cannot exceed 500 characters'],
            default: '',
        },
        location: {
            type: String,
            default: '',
        },
        website: {
            type: String,
            default: '',
        },

        // ── Instructor-only fields ─────────────────────────────────────────
        specialization: {
            type: String,
            default: '',
        },
        experience: {
            type: String,       // e.g. "5+ years"
            default: '',
        },

        // ── Account Status ─────────────────────────────────────────────────
        isActive: {
            type: Boolean,
            default: true,
        },
        isEmailVerified: {
            type: Boolean,
            default: false,
        },
        emailVerifyToken: {
            type: String,
            default: null,
        },
        resetPasswordToken: {
            type: String,
            default: null,
        },
        resetPasswordExpires: {
            type: Date,
            default: null,
        },

        // ── Social links (optional) ─────────────────────────────────────────
        socialLinks: {
            linkedin: { type: String, default: '' },
            twitter: { type: String, default: '' },
            github: { type: String, default: '' },
        },

        // ── Timestamps ─────────────────────────────────────────────────────
        lastLogin: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,      // createdAt, updatedAt
    }
);

// ── Indexes ────────────────────────────────────────────────────────────────
userSchema.index({ email: 1 });
userSchema.index({ role: 1 });
userSchema.index({ createdAt: -1 });

// ── Hash password before save ──────────────────────────────────────────────
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    try {
        const salt = await bcryptjs.genSalt(12);
        this.password = await bcryptjs.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});

// ── Compare password ───────────────────────────────────────────────────────
userSchema.methods.comparePassword = async function (candidatePassword) {
    return bcryptjs.compare(candidatePassword, this.password);
};

// ── Hide sensitive fields in JSON responses ────────────────────────────────
userSchema.methods.toJSON = function () {
    const obj = this.toObject();
    delete obj.password;
    delete obj.emailVerifyToken;
    delete obj.resetPasswordToken;
    delete obj.resetPasswordExpires;
    return obj;
};

export default mongoose.model('User', userSchema);
