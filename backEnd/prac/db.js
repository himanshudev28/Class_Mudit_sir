let express  =require("express")
const mongoose = require('mongoose');

// Replace the following with your MongoDB connection string
const dbURI = 'mongodb://localhost:27017/myproject';

// Connect to MongoDB
mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err);
  });

// Export the mongoose connection
module.exports = mongoose;