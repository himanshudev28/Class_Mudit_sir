const express = require('express');
const app = express();
const port = 3000;
const routes = require('./route');
const mongoose = require('../database/db'); // Import the mongoose connection

// Middleware to parse JSON bodies
app.use(express.json());

// Use the routes defined in route.js
app.use('/', routes);

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});