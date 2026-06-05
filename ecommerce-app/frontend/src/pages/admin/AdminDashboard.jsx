import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminGetStats, adminGetOrders, adminUpdateOrderStatus } from '../../services/api';
import { Users, Package, ShoppingBag, DollarSign } from 'lucide-react';
import './Admin.css';

const STATUS_OPTIONS = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
const STATUS_COLORS = {
  PENDING: 'badge-warning', CONFIRMED: 'badge-primary',
  SHIPPED: 'badge-primary', DELIVERED: 'badge-success', CANCELLED: 'badge-danger',
};

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([adminGetStats(), adminGetOrders()])
      .then(([{ data: s }, { data: o }]) => { setStats(s); setOrders(o.slice(0, 10)); })
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (orderId, status) => {
    try {
      const { data } = await adminUpdateOrderStatus(orderId, status);
      setOrders(prev => prev.map(o => o.id === orderId ? data : o));
    } catch (err) { alert('Failed to update status'); }
  };

  if (loading) return <div className="spinner-container"><div className="spinner"></div></div>;

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-subtitle">Overview of your store</p>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          {[
            { icon: <Users size={24} />, label: 'Total Users', value: stats?.totalUsers, color: '#6366f1' },
            { icon: <Package size={24} />, label: 'Products', value: stats?.totalProducts, color: '#f59e0b' },
            { icon: <ShoppingBag size={24} />, label: 'Total Orders', value: stats?.totalOrders, color: '#10b981' },
            { icon: <DollarSign size={24} />, label: 'Total Revenue', value: `$${stats?.totalRevenue?.toFixed(2)}`, color: '#ec4899' },
          ].map((stat, i) => (
            <div key={i} className="stat-card card">
              <div className="stat-icon" style={{ color: stat.color, background: `${stat.color}22` }}>{stat.icon}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="admin-quick-links">
          <Link to="/admin/products" className="btn btn-primary" id="admin-products-btn">
            <Package size={16} /> Manage Products
          </Link>
        </div>

        {/* Recent Orders */}
        <div className="card" style={{ marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 700 }}>Recent Orders</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Update Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.user?.name}</td>
                    <td>${order.totalAmount?.toFixed(2)}</td>
                    <td><span className={`badge ${STATUS_COLORS[order.status]}`}>{order.status}</span></td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td>
                      <select
                        className="form-control"
                        style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }}
                        value={order.status}
                        onChange={e => handleStatusChange(order.id, e.target.value)}
                        id={`order-status-${order.id}`}
                      >
                        {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
