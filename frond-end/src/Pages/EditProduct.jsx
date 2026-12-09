import React, { useState } from 'react';
import './EditProduct.css';
import axiosInstance from '../Services/AxiosConfig';

function EditProduct({ onClose, products }) {
  const [data, setData] = useState({
    name: products.name,
    image: products.image,
    brand: products.brand,
    size: products.size,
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
      const response = await axiosInstance.patch(`/productupdate/${products._id}`, data, getToken());
      alert('Data updated successfully');
      onClose();
    } catch (error) {
      console.log(error);
      alert('failed to add data');
    }
  };

  return (
    <div className="add-product-overlay">
      <div className="add-product-modal">
        <h2>Edit Product</h2>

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

export default EditProduct;
