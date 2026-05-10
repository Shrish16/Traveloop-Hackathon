const express = require('express');
const cors = require('cors');
const { dbGet, dbRun } = require('./db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const JWT_SECRET = 'super-secret-traveloop-key'; // For hackathon purposes

// Authentication Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (token == null) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// 1. Auth - Register
app.post('/api/auth/register', async (req, res) => {
    try {
        const { email, password, first_name, last_name, phone, city, country, profile_pic } = req.body;
        const hashedPassword = bcrypt.hashSync(password, 8);

        const existingUser = await dbGet('SELECT * FROM users WHERE email = ? OR phone = ?', [email, phone]);
        if (existingUser) return res.status(400).json({ error: 'User with this email or phone already exists' });

        const result = await dbRun(
            `INSERT INTO users (email, password, first_name, last_name, phone, city, country, profile_pic) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [email, hashedPassword, first_name, last_name, phone, city, country, profile_pic]
        );

        const token = jwt.sign({ id: result.lastID, email }, JWT_SECRET, { expiresIn: '24h' });
        res.status(201).json({ token, user: { id: result.lastID, email, first_name, last_name, phone } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Auth - Login (Email or Phone)
app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body; // username can be email or phone
        
        const user = await dbGet('SELECT * FROM users WHERE email = ? OR phone = ?', [username, username]);
        if (!user) return res.status(400).json({ error: 'User not found' });
        
        const validPassword = bcrypt.compareSync(password, user.password);
        if (!validPassword) return res.status(401).json({ error: 'Invalid password' });

        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });
        res.json({ token, user: { id: user.id, email: user.email, first_name: user.first_name, last_name: user.last_name } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2a. Auth - Forgot Password
app.post('/api/auth/forgot-password', async (req, res) => {
    try {
        const { username } = req.body;
        const user = await dbGet('SELECT * FROM users WHERE email = ? OR phone = ?', [username, username]);
        if (!user) return res.status(400).json({ error: 'User not found' });
        res.json({ message: 'Password reset link sent to your contact method.' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2b. Auth - Send OTP
app.post('/api/auth/send-otp', async (req, res) => {
    try {
        const { username, method } = req.body; // method: 'email' or 'phone'
        const user = await dbGet('SELECT * FROM users WHERE email = ? OR phone = ?', [username, username]);
        if (!user) return res.status(400).json({ error: 'User not found' });
        res.json({ message: 'OTP sent successfully. Hint: use 1234', method });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2c. Auth - Verify OTP
app.post('/api/auth/verify-otp', async (req, res) => {
    try {
        const { username, otp } = req.body;
        if (otp !== '1234') return res.status(401).json({ error: 'Invalid OTP' });
        
        const user = await dbGet('SELECT * FROM users WHERE email = ? OR phone = ?', [username, username]);
        if (!user) return res.status(400).json({ error: 'User not found' });
        
        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });
        res.json({ token, user: { id: user.id, email: user.email, first_name: user.first_name, last_name: user.last_name } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. Get User Profile
app.get('/api/users/me', authenticateToken, async (req, res) => {
    try {
        const user = await dbGet('SELECT id, email, first_name, last_name, phone, city, country, profile_pic FROM users WHERE id = ?', [req.user.id]);
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
