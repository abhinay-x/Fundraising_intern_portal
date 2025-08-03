// index.js - Main Server File
const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 5000;

// Import dummy data
const intern = require('./data/intern.json');
const leaderboard = require('./data/leaderboard.json');
const referrals = require('./data/referrals.json');
const donations = require('./data/donations.json');

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'FundRaise Portal Backend API is running!',
        version: '1.0.0',
        endpoints: [
            'GET /api/intern',
            'GET /api/leaderboard',
            'GET /api/referrals',
            'GET /api/donations'
        ]
    });
});

// API Endpoints
app.get('/api/intern', (req, res) => {
    try {
        res.json({
            status: 'success',
            data: intern
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to fetch intern data'
        });
    }
});

app.get('/api/leaderboard', (req, res) => {
    try {
        res.json({
            status: 'success',
            data: leaderboard
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to fetch leaderboard data'
        });
    }
});

app.get('/api/referrals', (req, res) => {
    try {
        res.json({
            status: 'success',
            data: referrals
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to fetch referrals data'
        });
    }
});

app.get('/api/donations', (req, res) => {
    try {
        res.json({
            status: 'success',
            data: donations
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to fetch donations data'
        });
    }
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        status: 'error',
        message: `Route ${req.originalUrl} not found`
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({
        status: 'error',
        message: 'Something went wrong!'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📊 API endpoints available at http://localhost:${PORT}/api/`);
    console.log(`🔥 Backend is ready for your FundRaise Portal!`);
}); 