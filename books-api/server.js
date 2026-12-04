import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './db/connect.js';
import usersRouter from './api/users/usersRouter.js';
import booksRouter from './api/books/booksRouter.js';
import readingListRouter from './api/readingList/readingListRouter.js';
import reviewsRouter from './api/reviews/reviewsRouter.js';

const app = express();
const port = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

// Routes
app.use('/api/users', usersRouter);
// Must come before booksRouter, otherwise /api/books/list would match /api/books/:id
app.use('/api/books/list', readingListRouter);
app.use('/api/books/:bookId/reviews', reviewsRouter);
app.use('/api/books', booksRouter);

// Unknown routes
app.use((req, res) => {
    res.status(404).json({ msg: 'Route not found' });
});

// Error handler - must have 4 parameters so Express recognises it
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
    // Mongoose validation failed, e.g. username too short
    if (err.name === 'ValidationError') {
        const msg = Object.values(err.errors).map(e => e.message).join(' ');
        return res.status(400).json({ success: false, msg });
    }
    // Invalid MongoDB id in the URL
    if (err.name === 'CastError') {
        return res.status(400).json({ success: false, msg: `Invalid ${err.path}: ${err.value}` });
    }
    // Duplicate value on a unique field
    if (err.code === 11000) {
        return res.status(409).json({ success: false, msg: 'That value already exists.' });
    }

    console.error(err);
    if (process.env.NODE_ENV === 'production') {
        return res.status(500).json({ success: false, msg: 'Something went wrong!' });
    }
    res.status(500).json({ success: false, msg: err.message, stack: err.stack });
});

await connectDB();
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});