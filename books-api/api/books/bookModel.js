import mongoose from 'mongoose';

export const GENRES = [
    'Fiction', 'Non-fiction', 'Fantasy', 'Sci-Fi', 'Mystery',
    'Thriller', 'Romance', 'Horror', 'Biography', 'History', 'Poetry', 'Other'
];

const BookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxlength: [200, 'Title must be at most 200 characters']
    },
    author: {
        type: String,
        required: [true, 'Author is required'],
        trim: true,
        maxlength: [100, 'Author must be at most 100 characters']
    },
    genre: {
        type: String,
        required: [true, 'Genre is required'],
        enum: { values: GENRES, message: '{VALUE} is not a valid genre' }
    },
    publishedYear: {
        type: Number,
        validate: {
            // Optional field: empty is fine, otherwise it must be a sensible year
            validator: (year) =>
                year == null ||
                (Number.isInteger(year) && year >= 1000 && year <= new Date().getFullYear()),
            message: (props) => `${props.value} is not a valid published year`
        }
    },
    description: {
        type: String,
        trim: true,
        maxlength: [2000, 'Description must be at most 2000 characters']
    },
    coverUrl: {
        type: String,
        trim: true,
        validate: {
            // Optional field: empty is fine, otherwise it must be an http(s) link
            validator: (url) => !url || /^https?:\/\/.+/.test(url),
            message: 'Cover URL must start with http:// or https://'
        }
    },
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

export default mongoose.model('Book', BookSchema);