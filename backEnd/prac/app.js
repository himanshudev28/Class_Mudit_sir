// app.js
const express = require('express');
const connectDB = require('./db');
const routes = require('./route');

const app = express();
const PORT = 5001;

// Middleware to parse JSON bodies
app.use(express.json());

// Connect to MongoDB

// Use routes
app.use('/', routes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});