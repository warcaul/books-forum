import express from 'express';
import mongoose from 'mongoose';
import Book from '../books/bookModel.js';
import authenticate from '../../middleware/authenticate.js';

const router = express.Router();

// Every reading list route needs a logged-in user (req.user)
router.use(authenticate);

// Find the entry for a book in the user's list (or undefined)
const findEntry = (user, bookId) =>
    user.readingList.find((entry) => entry.book.equals(bookId));

// Reject ids that can't be MongoDB ObjectIds before using them
const checkBookId = (bookId, res) => {
    if (!mongoose.isValidObjectId(bookId)) {
        res.status(400).json({ success: false, msg: `Invalid book id: ${bookId}` });
        return false;
    }
    return true;
};

// GET /api/books/list - the user's reading list, with full book details
router.get('/', async (req, res) => {
    await req.user.populate({
        path: 'readingList.book',
        populate: { path: 'postedBy', select: 'username' }
    });
    // A book deleted by its poster comes back as null - leave it out
    const list = req.user.readingList.filter((entry) => entry.book);
    res.status(200).json(list);
});

// POST /api/books/list - add a book: { "bookId": "...", "status": "reading" (optional) }
router.post('/', async (req, res) => {
    const { bookId, status } = req.body ?? {};
    if (!bookId) {
        return res.status(400).json({ success: false, msg: 'bookId is required.' });
    }
    if (!checkBookId(bookId, res)) return;

    const book = await Book.findById(bookId);
    if (!book) {
        return res.status(404).json({ success: false, msg: 'Book not found.' });
    }
    if (findEntry(req.user, book._id)) {
        return res.status(409).json({ success: false, msg: 'This book is already in your reading list.' });
    }

    req.user.readingList.push({ book: book._id, status });
    await req.user.save(); // runs the enum validator on status
    res.status(201).json(findEntry(req.user, book._id));
});

// PUT /api/books/list/:bookId - change the status: { "status": "finished" }
router.put('/:bookId', async (req, res) => {
    if (!checkBookId(req.params.bookId, res)) return;

    const entry = findEntry(req.user, req.params.bookId);
    if (!entry) {
        return res.status(404).json({ success: false, msg: 'This book is not in your reading list.' });
    }
    if (!req.body?.status) {
        return res.status(400).json({ success: false, msg: 'status is required.' });
    }

    entry.status = req.body.status;
    await req.user.save();
    res.status(200).json(entry);
});

// DELETE /api/books/list/:bookId - remove a book from the list
router.delete('/:bookId', async (req, res) => {
    if (!checkBookId(req.params.bookId, res)) return;

    const entry = findEntry(req.user, req.params.bookId);
    if (!entry) {
        return res.status(404).json({ success: false, msg: 'This book is not in your reading list.' });
    }

    req.user.readingList.pull(entry);
    await req.user.save();
    res.status(204).end();
});

export default router;