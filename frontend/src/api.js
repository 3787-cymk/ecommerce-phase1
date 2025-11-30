import axios from 'axios';


const API = axios.create({
baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api'
});


export const fetchProducts = (params) => API.get('/products', { params }).then(r => r.data);
export const fetchCategories = () => API.get('/products/categories').then(r => r.data);