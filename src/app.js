const express = require('express');
const schoolRoutes = require('./routes/schoolRoutes');

const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// Register API routes
app.use('/api', schoolRoutes);

// Base route for health check
app.get('/', (req, res) => {
  res.send('School Management API is running. Use /api/addSchool and /api/listSchools endpoints.');
});

// Generic 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

module.exports = app;
