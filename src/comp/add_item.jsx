// AddItem.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddItem = () => {
  const [item, setItem] = useState({
    name: '',
    description: '',
    prise: '',
    category: '',
    rating: '',
    discount: '',
    isstock: true,
    imageurl: '',
    time: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setItem({
      ...item,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch('http://localhost:5000/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    });

    if (response.ok) {
      alert('Item added successfully!');
      navigate('/'); // or wherever you want to redirect
    } else {
      alert('Failed to add item');
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: 'auto' }}>
      <h2>Add New Menu Item</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required /><br />
        <input name="description" placeholder="Description" onChange={handleChange} required /><br />
        <input name="prise" placeholder="Price" type="number" onChange={handleChange} required /><br />
        <input name="category" placeholder="Category" onChange={handleChange} /><br />
        <input name="rating" placeholder="Rating" type="number" step="0.1" onChange={handleChange} /><br />
        <input name="discount" placeholder="Discount (%)" type="number" onChange={handleChange} /><br />
        <input name="imageurl" placeholder="Image URL" onChange={handleChange} /><br />
        <input name="time" placeholder="Prep Time (min)" type="number" onChange={handleChange} /><br />
        <label>
          In Stock:
          <input name="isstock" type="checkbox" checked={item.isstock} onChange={handleChange} />
        </label><br />
        <button type="submit">Add Item</button>
      </form>
    </div>
  );
};

export default AddItem;
