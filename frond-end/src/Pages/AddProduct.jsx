import React, { useState } from 'react';
import './AddProduct.css';
import axiosInstance from '../Services/AxiosConfig';

function AddProduct({ onClose }) {
  const [data, setData] = useState({
    name: '',
    image: '',
    brand: '',
    size: '',
  });
  const changeFunction = e => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const getToken = () => {
    const token = localStorage.getItem('token');

    return {
      headers: {
        authorization: `Bearer ${token}`,
      },
    };
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post('/product', data, getToken());
      alert('Data added successfully');
      onClose();
    } catch (error) {
      console.log(error);
      alert('failed to add data');
    }
  };

  return (
    <div className="add-product-overlay">
      <div className="add-product-modal">
        <h2>Add New Product</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={data.name}
            onChange={changeFunction}
            required
          />

          <input
            type="text"
            name="image"
            placeholder="ImageURL"
            value={data.image}
            onChange={changeFunction}
            required
          />

          <input
            type="text"
            name="brand"
            placeholder="Brand"
            value={data.brand}
            onChange={changeFunction}
            required
          />

          <input
            type="text"
            name="size"
            placeholder="Size"
            value={data.size}
            onChange={changeFunction}
            required
          />

          <button type="submit">Submit</button>

          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;
