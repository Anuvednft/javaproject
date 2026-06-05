import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { placeOrder } from '../services/api';
import './Cart.css';

export default function Cart() {
  const { cart, updateItem, removeItem, fetchCart } = useCart();
  const navigate = useNavigate();
  const [ordering, setOrdering] = useState(false);
  const [address, setAddress] = useState('');
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => { fetchCart(); }, []);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!address.trim()) return;
    setOrdering(true);
    try {
      await placeOrder({ shippingAddress: address });
      setSuccess('🎉 Order placed successfully!');
      setShowOrderForm(false);
      fetchCart();
      setTimeout(() => navigate('/orders'), 2000);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to place order');
    } finally {
      setOrdering(false);
    }
  };

  if (!cart || cart.items?.length === 0) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <ShoppingBag size={80} />
            <h2>Your cart is empty</h2>
            <p>Add some products to get started!</p>
            <button className="btn btn-primary" onClick={() => navigate('/products')} style={{ marginTop: '1rem' }}>
              Browse Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/products')}>
            <ArrowLeft size={14} /> Back
          </button>
          <h1 className="page-title">Shopping Cart</h1>
        </div>

        {success && <div className="alert alert-success">{success}</div>}

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            {cart.items.map(item => (
              <div key={item.id} className="cart-item card fade-in">
                <img src={item.product.imageUrl || 'https://via.placeholder.com/80'} alt={item.product.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <h3>{item.product.name}</h3>
                  <div className="cart-item-price">${item.product.price?.toFixed(2)} each</div>
                </div>
                <div className="cart-item-controls">
                  <button className="qty-btn" onClick={() => updateItem(item.id, item.quantity - 1)} id={`qty-minus-${item.id}`}>
                    <Minus size={14} />
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateItem(item.id, item.quantity + 1)} id={`qty-plus-${item.id}`}>
                    <Plus size={14} />
                  </button>
                </div>
                <div className="cart-item-subtotal">${(item.product.price * item.quantity).toFixed(2)}</div>
                <button className="btn btn-danger btn-sm" onClick={() => removeItem(item.id)} id={`remove-item-${item.id}`}>
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="cart-summary card">
            <h2>Order Summary</h2>
            <div className="summary-row"><span>Subtotal</span><span>${cart.total?.toFixed(2)}</span></div>
            <div className="summary-row"><span>Shipping</span><span className="free-text">Free</span></div>
            <div className="summary-row total"><span>Total</span><span>${cart.total?.toFixed(2)}</span></div>

            {!showOrderForm ? (
              <button className="btn btn-primary summary-checkout-btn" onClick={() => setShowOrderForm(true)} id="checkout-btn">
                Proceed to Checkout
              </button>
            ) : (
              <form onSubmit={handlePlaceOrder} className="order-form">
                <div className="form-group">
                  <label>Shipping Address</label>
                  <textarea
                    className="form-control"
                    placeholder="Enter your full shipping address..."
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    rows={3}
                    required
                    id="shipping-address"
                  />
                </div>
                <button type="submit" className="btn btn-primary summary-checkout-btn" disabled={ordering} id="place-order-btn">
                  {ordering ? 'Placing Order...' : '🛒 Place Order'}
                </button>
                <button type="button" className="btn btn-secondary summary-checkout-btn" onClick={() => setShowOrderForm(false)}>
                  Cancel
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
