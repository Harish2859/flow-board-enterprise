import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import pool from './config/db.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// --- Security & Parsing Middleware ---
app.use(cors({
    origin: process.env.FRONTEND_URL, // e.g., http://localhost:5173
    credentials: true, // Absolutely required for SameSite/HttpOnly cookies to pass through
}));
app.use(express.json()); // Parses incoming JSON payloads
app.use(cookieParser()); // Extracts cookies from incoming requests

// --- Health Check Route ---
app.get('/api/health', async (req, res) => {
    try {
        // Ping the database to ensure the pool is working
        const dbResult = await pool.query('SELECT NOW()');
        res.status(200).json({
            status: 'success',
            message: 'Flow-Board API is active',
            database_time: dbResult.rows[0].now,
        });
    } catch (error) {
        console.error('Database connection failed:', error);
        res.status(500).json({ status: 'error', message: 'Database disconnected' });
    }
});
app.use('/api/auth', authRoutes);
// --- Server Initialization ---
app.listen(PORT, () => {
    console.log(`🚀 Server locked and loaded on port ${PORT}`);
});