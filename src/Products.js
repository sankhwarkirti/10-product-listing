import React, { useState } from 'react';
export default function Products({data}) {
  const [search,setSearch] = useState('');
  const [sort,setSort] = useState('');

  const filtered = data
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .slice()
    .sort((a,b)=>{
      if(sort==='price-low') return a.price-b.price;
      if(sort==='price-high') return b.price-a.price;
      return 0;
    });

  return (
    <div style={{padding:20}}>
      <input placeholder="Search" onChange={e=>setSearch(e.target.value)} />
      <select onChange={e=>setSort(e.target.value)} defaultValue="">
        <option value="">Sort</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
      </select>
      <div style={{marginTop:12}}>
        {filtered.map(p=> <div key={p.id}>{p.name} - ₹{p.price}</div>)}
      </div>
    </div>
  );
}
