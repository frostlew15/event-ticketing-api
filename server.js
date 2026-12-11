
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Import routes
const userRoutes = require('./routes/userRoutes');
const eventRoutes = require('./routes/eventRoutes');
const ticketRoutes = require('./routes/ticketRoutes');

// Welcome route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to the Event Ticketing System API',
        status: 'Server is running'
    });
});

// API routes
app.use('/api/users', userRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/tickets', ticketRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
