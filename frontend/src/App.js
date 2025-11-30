import React, { useEffect, useState } from 'react';
import { fetchProducts, fetchCategories } from './api';
import ProductList from './components/ProductList';
import Filters from './components/Filters';
import Pagination from './components/Pagination';


export default function App() {
const [productsData, setProductsData] = useState({ products: [], page: 1, totalPages: 1 });
const [loading, setLoading] = useState(false);
const [filters, setFilters] = useState({ page: 1, limit: 20, category: '', minPrice: '', maxPrice: '', search: '' });
const [categories, setCategories] = useState([]);


useEffect(() => { fetchCategories().then(d => setCategories(d.categories)).catch(()=>{}); }, []);


useEffect(() => { load(); }, [filters]);


const load = async () => {
setLoading(true);
try {
const data = await fetchProducts(filters);
setProductsData({ products: data.products, page: data.page, totalPages: data.totalPages });
} catch (err) {
console.error(err);
} finally { setLoading(false); }
};


const onFilterChange = (patch) => {
setFilters(prev => ({ ...prev, ...patch, page: 1 }));
};


const onPage = (page) => setFilters(prev => ({ ...prev, page }));


return (
<div className="container">
<header className="header">
<h1>Ecommerce — Phase 1</h1>
</header>
<Filters categories={categories} onChange={onFilterChange} filters={filters} />
{loading ? <div className="loading">Loading...</div> : (
<>
<ProductList products={productsData.products} />
<Pagination page={productsData.page} totalPages={productsData.totalPages} onPage={onPage} />
</>
)}
</div>
);
}