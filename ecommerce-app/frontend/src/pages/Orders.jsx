import { useState, useEffect } from 'react';
import { getMyOrders } from '../services/api';
import { Package, ChevronDown, ChevronUp } from 'lucide-react';
import './Orders.css';

const STATUS_COLORS = {
  PENDING: 'badge-warning',
  CONFIRMED: 'badge-primary',
  SHIPPED: 'badge-primary',
  DELIVERED: 'badge-success',
  CANCELLED: 'badge-danger',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    getMyOrders()
      .then(({ data }) => setOrders(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner-container"><div className="spinner"></div></div>;

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">My Orders</h1>
          <p className="page-subtitle">{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>
        </div>

        {orders.length === 0 ? (
          <div className="empty-state">
            <Package size={64} />
            <h3>No orders yet</h3>
            <p>Place your first order to see it here.</p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order.id} className="order-card card fade-in">
                <div className="order-header" onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}>
                  <div className="order-meta">
                    <div className="order-id">Order #{order.id}</div>
                    <div className="order-date">{new Date(order.createdAt).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })}</div>
                  </div>
                  <div className="order-right">
                    <span className={`badge ${STATUS_COLORS[order.status]}`}>{order.status}</span>
                    <span className="order-total">${order.totalAmount?.toFixed(2)}</span>
                    {expandedOrder === order.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </div>

                {expandedOrder === order.id && (
                  <div className="order-items">
                    <div className="order-address">📍 {order.shippingAddress}</div>
                    {order.items.map(item => (
                      <div key={item.id} className="order-item">
                        <img src={item.product.imageUrl || 'https://via.placeholder.com/50'} alt={item.product.name} />
                        <div>
                          <div className="order-item-name">{item.product.name}</div>
                          <div className="order-item-meta">Qty: {item.quantity} × ${item.unitPrice?.toFixed(2)}</div>
                        </div>
                        <div className="order-item-subtotal">${(item.unitPrice * item.quantity).toFixed(2)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
