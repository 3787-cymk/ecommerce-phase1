import React from 'react';


export default function ProductCard({ product }) {
return (
<div className="card">
<img src={product.image} alt={product.name} />
<div className="card-body">
<h3>{product.name}</h3>
<p className="price">₹{product.price}</p>
<p className="cat">{product.category}</p>
</div>
</div>
);
}