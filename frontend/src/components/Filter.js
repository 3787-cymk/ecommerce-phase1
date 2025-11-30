import React, { useState } from 'react';


export default function Filters({ categories, onChange, filters }) {
const [local, setLocal] = useState(filters);


const apply = () => onChange(local);
const reset = () => { setLocal({ page:1, limit:20, category:'', minPrice:'', maxPrice:'', search:'' }); onChange({ page:1, category:'', minPrice:'', maxPrice:'', search:'' }); };


return (
<div className="filters">
<input placeholder="Search" value={local.search} onChange={e=>setLocal(s=>({...s, search: e.target.value}))} />


<select value={local.category} onChange={e=>setLocal(s=>({...s, category: e.target.value}))}>
<option value="">All Categories</option>
{categories.map(c => <option key={c} value={c}>{c}</option>)}
</select>


<input placeholder="Min price" type="number" value={local.minPrice} onChange={e=>setLocal(s=>({...s, minPrice: e.target.value}))} />
<input placeholder="Max price" type="number" value={local.maxPrice} onChange={e=>setLocal(s=>({...s, maxPrice: e.target.value}))} />


<button onClick={apply}>Apply</button>
<button onClick={reset}>Reset</button>
</div>
);
}