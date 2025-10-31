// server.js
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import { createUsersTable } from './db.js'; // Import the function

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Parse JSON request bodies

// Initialize Database Table
createUsersTable().catch(err => {
    console.error("Failed to ensure 'users' table exists:", err);
    process.exit(1); // Exit if DB setup fails
});

// Routes
app.use('/api/auth', authRoutes);

// Basic route
app.get('/', (req, res) => {
  res.send('FarmChainX Backend is running!');
});

// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});