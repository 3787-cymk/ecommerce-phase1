// Run with: npm run seed
const mongoose = require('mongoose');
const Product = require('../models/Product');
const connectDB = require('../config/db');
require('dotenv').config();


const products = [];
const categories = ['Electronics', 'Clothing', 'Home', 'Books', 'Toys'];


for (let i = 1; i <= 100; i++) {
const category = categories[i % categories.length];
products.push({
name: `${category} Product ${i}`,
description: `Description for ${category} Product ${i}`,
price: Math.round((Math.random() * 200 + 5) * 100) / 100,
category,
image: `https://picsum.photos/seed/${i}/300/200`
});
}


const run = async () => {
try {
const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';
await connectDB(uri);
await Product.deleteMany({});
await Product.insertMany(products);
console.log('Seeded products');
process.exit(0);
} catch (err) {
console.error(err);
process.exit(1);
}
};


run();