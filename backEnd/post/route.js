// const express = require('express');
// const router = express.Router();

// // Basic route
// router.get('/', (req, res) => {
//   res.send('Hello World!');
// });

// // Test route for POST request
// router.post('/test', (req, res) => {
//   const data = req.body;
//   res.json({
//     message: 'Data received successfully',
//     receivedData: data
//   });
// });

// module.exports = router;

const express = require('express');
const router = express.Router();
const controller = require('./controller');

// Basic route
router.get('/', controller.getHome);

// Test route for POST request
router.post('/test', controller.postTest);


module.exports = router;