import React from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '1rem',
      textAlign: 'center',
      width: '250px',
      margin: '1rem'
    }}>
      <img 
        src={product.image} 
        alt={product.name}
        style={{ width: '100%', height: '150px', objectFit: 'cover' }}
      />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p style={{ fontSize: '1.2rem', color: '#27ae60', fontWeight: 'bold' }}>
        ₹{product.price.toLocaleString()}
      </p>
      <button
        onClick={() => addToCart(product)}
        style={{
          background: '#3498db',
          color: 'white',
          border: 'none',
          padding: '0.75rem 1.5rem',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
