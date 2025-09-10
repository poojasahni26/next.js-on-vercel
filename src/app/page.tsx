"use client";


<Link href="/update-product">
  <button style={{ marginBottom: '20px' }}>Update Product</button>
</Link>
import React, { useEffect, useState } from 'react';
import Link from 'next/link';


interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  description: string;
  image: string;
  rating: {
    count: number;
  };
}


const HomePage = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error('API error:', err));
  }, []);

  <Link href="/add-product">
  <button style={{ marginBottom: '20px' }}>Add New Product</button>
</Link>


const handleDelete = async (id: number) => {
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
      method: 'DELETE'
    });
    

    const data = await res.json();
    console.log('Deleted product:', data); 
alert(`Product "${data.title}" deleted successfully!`);

// Optional: remove it from local state
setProducts(prev => prev.filter(p => p.id !== id));
  } catch (error) {
    console.error('DELETE error:', error);
  }
};

  return (
    <div style={{ padding: '20px' }}>
      <h2>🛍️ Creating a Store!</h2>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <caption style={{ captionSide: 'top', fontWeight: 'bold', marginBottom: '8px' }}>
          Product List
        </caption>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Image</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Product Name</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Category</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Price</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Details</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                <img
                  src={product.image}
                  alt={product.title}
                  style={{ width: '40px', height: '40px', objectFit: 'contain' }}
                />
              </td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{product.title}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{product.category}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>${product.price}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                <Link href={`/product/${product.id}`}>
                  <button style={{ padding: '6px 12px', cursor: 'pointer' }}>View Details</button>
                </Link>
                <td>
  <button onClick={() => handleDelete(product.id)} style={{ marginLeft: '10px', backgroundColor: 'red', color: 'white' }}>
    Delete
  </button>
</td>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default HomePage;