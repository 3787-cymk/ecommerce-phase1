const express = require('express');
const router = express.Router();
const Product = require('../models/Product');


// GET /api/products
// Query params: page, limit, category, minPrice, maxPrice, search
router.get('/', async (req, res) => {
try {
const page = parseInt(req.query.page) || 1;
const limit = parseInt(req.query.limit) || 20;
const skip = (page - 1) * limit;


const filter = {};
if (req.query.category) filter.category = req.query.category;
if (req.query.minPrice) filter.price = { ...filter.price, $gte: Number(req.query.minPrice) };
if (req.query.maxPrice) filter.price = { ...filter.price, $lte: Number(req.query.maxPrice) };
if (req.query.search) filter.name = { $regex: req.query.search, $options: 'i' };


const total = await Product.countDocuments(filter);
const products = await Product.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 });


res.json({
page,
limit,
total,
totalPages: Math.ceil(total / limit),
products
});
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
});


// GET categories list
router.get('/categories', async (req, res) => {
try {
const categories = await Product.distinct('category');
res.json({ categories });
} catch (err) {
res.status(500).json({ message: 'Server error' });
}
});


module.exports = router;