import React, {useEffect, useState} from 'react';

export default function App(){
  const [products,setProducts] = useState([]);
  useEffect(()=>{
    fetch((process.env.REACT_APP_BACKEND_URL||'http://localhost:4000') + '/api/products')
      .then(r=>r.json())
      .then(setProducts)
      .catch(console.error);
  },[]);

  return (
    <div style={{padding:20,fontFamily:'Arial'}}>
      <h1>Mini E‑Commerce</h1>
      <ul>
        {products.map(p=> (
          <li key={p.id}>{p.name} — ₹{p.price} — stock: {p.stock}</li>
        ))}
      </ul>
    </div>
  );
}
