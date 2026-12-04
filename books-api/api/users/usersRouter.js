import express from 'express';
import jwt from 'jsonwebtoken';
import User from './userModel.js';
import authenticate from '../../middleware/authenticate.js';

const router = express.Router();

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const createToken = (user) =>
    jwt.sign({ id: user._id }, process.env.SECRET, { expiresIn: '1d' });

// POST /api/users/register
router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ success: false, msg: 'Username and password are required.' });
    }
    if (!passwordRegex.test(password)) {
        return res.status(400).json({
            success: false,
            msg: 'Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number and a special character (@$!%*?&).'
        });
    }
    if (await User.findByUsername(username)) {
        return res.status(409).json({ success: false, msg: 'Username is already taken.' });
    }
    await User.create({ username, password });
    res.status(201).json({ success: true, msg: 'User successfully created.' });
});

// POST /api/users/login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ success: false, msg: 'Username and password are required.' });
    }
    const user = await User.findByUsername(username);
    if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ success: false, msg: 'Invalid username or password.' });
    }
    res.status(200).json({ success: true, token: 'Bearer ' + createToken(user), username: user.username });
});

// GET /api/users/me - protected: returns the logged-in user
router.get('/me', authenticate, (req, res) => {
    res.status(200).json(req.user);
});

export default router;