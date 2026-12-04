import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './db/connect.js';

const app = express();
const port = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

// Unknown routes
app.use((req, res) => {
    res.status(404).json({ msg: 'Route not found' });
});

// Error handler - must have 4 parameters so Express recognises it
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
    console.error(err);
    if (process.env.NODE_ENV === 'production') {
        return res.status(500).json({ msg: 'Something went wrong!' });
    }
    res.status(500).json({ msg: err.message, stack: err.stack });
});

await connectDB();
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});