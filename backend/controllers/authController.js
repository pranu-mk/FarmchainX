// controllers/authController.js
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { pool } from '../db.js';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    console.error("FATAL ERROR: JWT_SECRET is not defined.");
    process.exit(1);
}

// Signup / Register User
export const registerUser = async (req, res) => {
    const { name, email, password, role } = req.body;

    // Basic validation
    if (!name || !email || !password || !role) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    // Role validation (ensure role is one of the allowed values)
    const allowedRoles = ['admin', 'farmer', 'distributor', 'retailer', 'consumer'];
    if (!allowedRoles.includes(role)) {
        return res.status(400).json({ message: 'Invalid user role specified' });
    }

    let connection;
    try {
        connection = await pool.getConnection();

        // Check if user already exists
        const [existingUsers] = await connection.query(
            'SELECT email FROM users WHERE email = ?',
            [email]
        );

        // Check if existingUsers is an array and has length > 0
        if (Array.isArray(existingUsers) && existingUsers.length > 0) {
            return res.status(409).json({ message: 'Email already in use' });
        }

        // Hash password
        const saltRounds = 10;
        const password_hash = await bcrypt.hash(password, saltRounds);

        // Generate unique ID
        const userId = uuidv4();

        // Insert new user
        await connection.query(
            'INSERT INTO users (id, name, email, password_hash, role) VALUES (?, ?, ?, ?, ?)',
            [userId, name, email, password_hash, role]
        );

        // Don't send password hash back
        const newUser = { id: userId, name, email, role };

        // Generate JWT
        const token = jwt.sign(
            { id: newUser.id, email: newUser.email, role: newUser.role },
            JWT_SECRET,
            { expiresIn: '1h' } // Token expires in 1 hour
        );

        res.status(201).json({ message: 'User registered successfully', user: newUser, token });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Server error during registration' });
    } finally {
        if (connection) connection.release();
    }
};

// Login User
export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    let connection;
    try {
        connection = await pool.getConnection();

        // Find user by email
        const [users] = await connection.query(
            'SELECT id, name, email, password_hash, role FROM users WHERE email = ?',
            [email]
        );

        // Check if users array exists and has at least one user
        if (!Array.isArray(users) || users.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const user = users[0];

        // Compare password with hashed password
        const isMatch = await bcrypt.compare(password, user.password_hash);

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Generate JWT
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '1h' } // Token expires in 1 hour
        );

        // Prepare user data to send back (excluding password hash)
        const userToSend = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        };

        res.status(200).json({ message: 'Login successful', user: userToSend, token });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error during login' });
    } finally {
        if (connection) connection.release();
    }
};