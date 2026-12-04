import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

export const READING_STATUSES = ['want-to-read', 'reading', 'finished'];

// One entry in a user's reading list: which book + how far the user is with it
const ReadingListEntrySchema = new mongoose.Schema({
    book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
    status: {
        type: String,
        enum: { values: READING_STATUSES, message: '{VALUE} is not a valid reading status' },
        default: 'want-to-read'
    },
    addedAt: { type: Date, default: Date.now }
}, { _id: false }); // entries are identified by their book, so no separate _id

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
    password: { type: String, required: true },
    readingList: { type: [ReadingListEntrySchema], default: [] }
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