const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');
const productsRouter = require('./routes/products');


const app = express();
app.use(cors());
app.use(express.json());


const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';


connectDB(MONGODB_URI);


app.use('/api/products', productsRouter);


app.get('/', (req, res) => res.send('Ecommerce API running'));


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));