import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username is required'],
        unique: true,
        trim: true,
        lowercase: true,
        minlength: [3, 'Username must be at least 3 characters'],
        maxlength: [30, 'Username must be at most 30 characters'],
        match: [/^[a-z0-9_]+$/, 'Username can only contain letters, numbers and underscores']
    },
    password: { type: String, required: true }
}, { timestamps: true });

// Hash the password before saving (only when it is new or changed)
UserSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 12);
});

// Check a plain-text password against the stored hash
UserSchema.methods.comparePassword = function (password) {
    return bcrypt.compare(password, this.password);
};

UserSchema.statics.findByUsername = function (username) {
    return this.findOne({ username: String(username).toLowerCase() });
};

// Never include the password hash when a user is sent as JSON
UserSchema.set('toJSON', {
    transform: (doc, ret) => {
        delete ret.password;
        return ret;
    }
});

export default mongoose.model('User', UserSchema);