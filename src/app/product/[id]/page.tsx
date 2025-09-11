"use client";
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

// ✅ Define the Product interface to replace `any`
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

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null); // ✅ Use the interface here

  useEffect(() => {
    if (id) {
      fetch(`https://fakestoreapi.com/products/${id}`)
        .then(res => res.json())
        .then(data => setProduct(data));
    }
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>📦 Product Details</h2>
      <h3>{product.title}</h3>
      <p><strong>Description:</strong> {product.description}</p>
      <p><strong>Stock:</strong> {product.rating?.count ?? 'N/A'}</p>
      <Link href="/">
        <button style={{ marginTop: '20px' }}>Back to Store</button>
      </Link>
    </div>
  );
};

export default ProductDetails;