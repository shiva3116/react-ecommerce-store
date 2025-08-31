import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { cart, removeFromCart, getCartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Your Cart is Empty</h2>
        <p>Add some products to get started!</p>
        <Link to="/" style={{
          display: 'inline-block',
          background: '#3498db',
          color: 'white',
          padding: '1rem 2rem',
          textDecoration: 'none',
          borderRadius: '4px',
          marginTop: '1rem'
        }}>
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Shopping Cart</h2>
      
      {cart.map(item => (
        <div key={item.id} style={{
          display: 'flex',
          alignItems: 'center',
          padding: '1rem',
          border: '1px solid #ddd',
          borderRadius: '8px',
          marginBottom: '1rem'
        }}>
          <img 
            src={item.image} 
            alt={item.name}
            style={{ width: '80px', height: '80px', objectFit: 'cover' }}
          />
          
          <div style={{ flex: 1, marginLeft: '1rem' }}>
            <h4>{item.name}</h4>
            <p>Quantity: {item.quantity}</p>
            <p style={{ color: '#27ae60', fontWeight: 'bold' }}>
              ₹{(item.price * item.quantity).toLocaleString()}
            </p>
          </div>
          
          <button
            onClick={() => removeFromCart(item.id)}
            style={{
              background: '#e74c3c',
              color: 'white',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Remove
          </button>
        </div>
      ))}
      
      <div style={{ textAlign: 'right', marginTop: '2rem' }}>
        <h3>Total: ₹{getCartTotal().toLocaleString()}</h3>
        <button
          style={{
            background: '#27ae60',
            color: 'white',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '1.1rem'
          }}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;
