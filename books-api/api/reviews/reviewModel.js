import mongoose from 'mongoose';

const ReviewSchema = new mongoose.Schema({
    book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rating: {
        type: Number,
        required: [true, 'Rating is required'],
        validate: {
            validator: (value) => Number.isInteger(value) && value >= 1 && value <= 5,
            message: 'Rating must be a whole number from 1 to 5'
        }
    },
    text: {
        type: String,
        required: [true, 'Review text is required'],
        trim: true,
        minlength: [10, 'Review must be at least 10 characters'],
        maxlength: [2000, 'Review must be at most 2000 characters']
    }
}, { timestamps: true });

// One review per user per book - enforced by the database itself
ReviewSchema.index({ book: 1, author: 1 }, { unique: true });

export default mongoose.model('Review', ReviewSchema);