// controller.js
const Product = require('./userSchema');

const createProduct = async (req, res) => {
        
    try {
        const { name, price, description } = req.body;

        //check
        let existinProduct=await Product.findOne({name:name});
        if(existinProduct){
            return res.json({
                message:"product already exists"
            })
        }

        const product = new Product({ name, price, description });
        await product.save();
        res.status(201).json({message:"data inserted succesfully"},product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { createProduct, getProducts };