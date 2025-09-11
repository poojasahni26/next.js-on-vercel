"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image'; // ✅ Import Next.js Image component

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

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
        method: 'DELETE'
      });

      const data = await res.json();
      alert(`Product "${data.title}" deleted successfully!`);
      setProducts(prev => prev.filter(p => p.id !== id));
    } catch (error) {
      console.error('DELETE error:', error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <Link href="/update-product">
        <button style={{ marginBottom: '20px' }}>Update Product</button>
      </Link>
      <Link href="/add-product">
        <button style={{ marginBottom: '20px', marginLeft: '10px' }}>Add New Product</button>
      </Link>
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
                <Image
                  src={product.image}
                  alt={product.title}
                  width={40}
                  height={40}
                  style={{ objectFit: 'contain' }}
                />
              </td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{product.title}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{product.category}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>${product.price}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                <Link href={`/product/${product.id}`}>
                  <button style={{ padding: '6px 12px', cursor: 'pointer' }}>View Details</button>
                </Link>
                <button
                  onClick={() => handleDelete(product.id)}
                  style={{ marginLeft: '10px', backgroundColor: 'red', color: 'white' }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default HomePage;