import express from 'express';
import mongoose from 'mongoose';
import Review from './reviewModel.js';
import Book from '../books/bookModel.js';
import authenticate from '../../middleware/authenticate.js';

// mergeParams: lets this router read :bookId from the path it is mounted on
const router = express.Router({ mergeParams: true });

// Runs for every route here: check :bookId is a real book
router.use(async (req, res, next) => {
    const { bookId } = req.params;
    if (!mongoose.isValidObjectId(bookId) || !(await Book.exists({ _id: bookId }))) {
        return res.status(404).json({ success: false, msg: 'Book not found.' });
    }
    next();
});

// Load a review of this book and check the logged-in user wrote it
const findOwnReview = async (req, res) => {
    const { bookId, reviewId } = req.params;
    if (!mongoose.isValidObjectId(reviewId)) {
        res.status(400).json({ success: false, msg: `Invalid review id: ${reviewId}` });
        return null;
    }
    const review = await Review.findOne({ _id: reviewId, book: bookId });
    if (!review) {
        res.status(404).json({ success: false, msg: 'Review not found.' });
        return null;
    }
    if (!review.author.equals(req.user._id)) {
        res.status(403).json({ success: false, msg: 'You can only change your own review.' });
        return null;
    }
    return review;
};

// GET /api/books/:bookId/reviews - public: all reviews of a book, newest first
router.get('/', async (req, res) => {
    const reviews = await Review.find({ book: req.params.bookId })
        .populate('author', 'username')
        .sort({ createdAt: -1 });
    res.status(200).json(reviews);
});

// POST /api/books/:bookId/reviews - protected: { "rating": 4, "text": "..." }
router.post('/', authenticate, async (req, res) => {
    const { bookId } = req.params;
    if (await Review.exists({ book: bookId, author: req.user._id })) {
        return res.status(409).json({ success: false, msg: 'You have already reviewed this book.' });
    }
    const review = await Review.create({
        book: bookId,
        author: req.user._id,
        rating: req.body?.rating,
        text: req.body?.text
    });
    await review.populate('author', 'username');
    res.status(201).json(review);
});

// PUT /api/books/:bookId/reviews/:reviewId - protected: only the author
router.put('/:reviewId', authenticate, async (req, res) => {
    const review = await findOwnReview(req, res);
    if (!review) return;

    if (req.body?.rating !== undefined) review.rating = req.body.rating;
    if (req.body?.text !== undefined) review.text = req.body.text;
    await review.save();
    await review.populate('author', 'username');
    res.status(200).json(review);
});

// DELETE /api/books/:bookId/reviews/:reviewId - protected: only the author
router.delete('/:reviewId', authenticate, async (req, res) => {
    const review = await findOwnReview(req, res);
    if (!review) return;

    await review.deleteOne();
    res.status(204).end();
});

export default router;