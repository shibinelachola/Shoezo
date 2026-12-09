import React from 'react';
import './Card.css';

function Card({ product }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />

      <h4>{product.name}</h4>
      <p>{product.price}</p>
      <p>{product.size}</p>

      <button>Add to cart</button>
    </div>
  );
}

export default Card;
