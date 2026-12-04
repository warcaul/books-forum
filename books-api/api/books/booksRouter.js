import express from 'express';
import Book from './bookModel.js';
import authenticate from '../../middleware/authenticate.js';
import User from '../users/userModel.js';
import Review from '../reviews/reviewModel.js';

const router = express.Router();

// Fields a user is allowed to set - anything else in the body is ignored
const EDITABLE_FIELDS = ['title', 'author', 'genre', 'publishedYear', 'description', 'coverUrl'];

const pickEditable = (body = {}) => {
    const data = {};
    for (const field of EDITABLE_FIELDS) {
        if (body[field] !== undefined) data[field] = body[field];
    }
    return data;
};

// GET /api/books - public: all books, newest first
// Optional filter: GET /api/books?genre=Fantasy
router.get('/', async (req, res) => {
    const filter = {};
    if (req.query.genre) {
        filter.genre = String(req.query.genre);
    }
    const books = await Book.find(filter)
        .populate('postedBy', 'username')
        .sort({ createdAt: -1 });
    res.status(200).json(books);
});

// GET /api/books/mine - protected: books posted by the logged-in user
// (must be defined BEFORE /:id, otherwise "mine" would be treated as an id)
router.get('/mine', authenticate, async (req, res) => {
    const books = await Book.find({ postedBy: req.user._id })
        .populate('postedBy', 'username')
        .sort({ createdAt: -1 });
    res.status(200).json(books);
});

// GET /api/books/:id - public: one book
router.get('/:id', async (req, res) => {
    const book = await Book.findById(req.params.id).populate('postedBy', 'username');
    if (!book) {
        return res.status(404).json({ success: false, msg: 'Book not found.' });
    }
    res.status(200).json(book);
});

// POST /api/books - protected: create a book posted by the logged-in user
router.post('/', authenticate, async (req, res) => {
    const book = await Book.create({ ...pickEditable(req.body), postedBy: req.user._id });
    await book.populate('postedBy', 'username');
    res.status(201).json(book);
});

// PUT /api/books/:id - protected: only the poster can edit
router.put('/:id', authenticate, async (req, res) => {
    const book = await Book.findById(req.params.id);
    if (!book) {
        return res.status(404).json({ success: false, msg: 'Book not found.' });
    }
    if (!book.postedBy.equals(req.user._id)) {
        return res.status(403).json({ success: false, msg: 'You can only edit books you posted.' });
    }
    Object.assign(book, pickEditable(req.body));
    await book.save();
    await book.populate('postedBy', 'username');
    res.status(200).json(book);
});

// DELETE /api/books/:id - protected: only the poster can delete
router.delete('/:id', authenticate, async (req, res) => {
    const book = await Book.findById(req.params.id);
    if (!book) {
        return res.status(404).json({ success: false, msg: 'Book not found.' });
    }
    if (!book.postedBy.equals(req.user._id)) {
        return res.status(403).json({ success: false, msg: 'You can only delete books you posted.' });
    }
    await book.deleteOne();
    // Also remove the deleted book from everyone's reading list
    await User.updateMany({}, { $pull: { readingList: { book: book._id } } });
    await Review.deleteMany({ book: book._id });
    res.status(204).end();
});

export default router;