// route.js
const express = require('express');
const router = express.Router();
const { createProduct, getProducts } = require('./controller');

router.post('/products', createProduct);
router.get('/getProducts', getProducts);

module.exports = router;