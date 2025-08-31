import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { getCartCount } = useCart();

  return (
    <header style={{
      background: '#2c3e50',
      color: 'white',
      padding: '1rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
        <h1>🛍️ My Shop</h1>
      </Link>
      <Link to="/cart" style={{ 
        color: 'white', 
        textDecoration: 'none',
        background: '#e74c3c',
        padding: '0.5rem 1rem',
        borderRadius: '20px'
      }}>
        🛒 Cart ({getCartCount()})
      </Link>
    </header>
  );
};

export default Header;
