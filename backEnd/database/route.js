const express = require('express');
const router = express.Router();
const controller = require('../database/controller');

// Basic route
router.get('/getdata', controller.getDataApi);

// Test route for POST request
router.post('/test', controller.postDataApi);

module.exports = router;