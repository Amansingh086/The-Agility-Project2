import React, { useState, useEffect } from 'react';
import { Trash2, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Page2() {
  const [cart, setCart] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const loadCart = () => {
      try {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
          setCart(JSON.parse(savedCart));
        }
      } catch (e) {
        console.error("Failed to load cart in Page2:", e);
        setCart([]);
      }
    };
    loadCart();

    // Listen for storage changes in other tabs/windows
    window.addEventListener('storage', loadCart);
    return () => window.removeEventListener('storage', loadCart);
  }, []);

  // Update localStorage whenever cart changes in this component
  const updateCart = (newCart) => {
    try {
      setCart(newCart);
      localStorage.setItem('cart', JSON.stringify(newCart));
    } catch (e) {
      console.error("Failed to update cart in Page2:", e);
    }
  };

  const removeFromCart = (id) => {
    const newCart = cart.filter(item => item.id !== id);
    updateCart(newCart);
    toast.error('Item removed from cart');
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Cart Details (Page 2)</h1>
        <p>Advanced review of your current cart selections.</p>
      </div>

      <div className="table-container">
        {cart.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>#{item.id}</td>
                  <td style={{ fontWeight: 600 }}>{item.title}</td>
                  <td>
                    <span style={{ 
                      padding: '0.25rem 0.5rem', 
                      backgroundColor: '#f1f5f9', 
                      borderRadius: '0.375rem',
                      fontSize: '0.75rem',
                      textTransform: 'capitalize'
                    }}>
                      {item.category}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{item.quantity}</td>
                  <td style={{ color: 'var(--primary)', fontWeight: 700 }}>
                    ${(item.total || 0).toFixed(2)}
                  </td>
                  <td>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                      <Trash2 size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
              <tr style={{ backgroundColor: '#f8fafc' }}>
                <td colSpan="4" style={{ textAlign: 'right', fontWeight: 700, fontSize: '1rem' }}>Grand Total:</td>
                <td style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.25rem' }}>
                  ${cart.reduce((sum, item) => sum + (item.total || 0), 0).toFixed(2)}
                </td>
                <td></td>
              </tr>
            </tbody>
          </table>
        ) : (
          <div className="empty-cart-container">
            <div className="empty-cart-icon">
              <ShoppingBag size={64} strokeWidth={1} />
            </div>
            <h2 style={{ color: '#1e293b', marginBottom: '0.5rem' }}>Your cart is empty</h2>
            <p style={{ color: '#64748b', marginBottom: '2rem' }}>Go to the Dashboard to add products!</p>
          </div>
        )}
      </div>
    </div>
  );
}
