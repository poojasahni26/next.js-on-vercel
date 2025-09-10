"use client";
import React, { useState } from 'react';

const UpdateProduct = () => {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    image: '',
    category: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch('https://fakestoreapi.com/products/1', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price)
        })
      });

      const data = await res.json();
      console.log('Product updated:', data);
      alert(`Product "${data.title}" updated successfully!`);
    } catch (error) {
      console.error('PUT error:', error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>✏️ Update Product</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange} required /><br />
        <input name="price" placeholder="Price" onChange={handleChange} required /><br />
        <textarea name="description" placeholder="Description" onChange={handleChange} required /><br />
        <input name="image" placeholder="Image URL" onChange={handleChange} required /><br />
        <input name="category" placeholder="Category" onChange={handleChange} required /><br />
        <button type="submit">Update Product</button>
      </form>
    </div>
  );
};

export default UpdateProduct;