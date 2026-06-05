import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Shield, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <div className="brand-icon">🛍️</div>
          <span className="brand-name">ShopEase</span>
        </Link>

        <div className="navbar-links">
          <Link to="/products" className="nav-link">Products</Link>
          {user && <Link to="/orders" className="nav-link">My Orders</Link>}
          {isAdmin() && <Link to="/admin" className="nav-link nav-link-admin"><Shield size={14} /> Admin</Link>}
        </div>

        <div className="navbar-actions">
          {user ? (
            <>
              <Link to="/cart" className="nav-cart-btn" id="nav-cart-btn">
                <ShoppingCart size={20} />
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </Link>
              <div className="nav-user">
                <User size={16} />
                <span>{user.name.split(' ')[0]}</span>
              </div>
              <button className="btn btn-sm btn-secondary" onClick={handleLogout} id="logout-btn">
                <LogOut size={14} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-sm btn-secondary" id="nav-login-btn">Login</Link>
              <Link to="/register" className="btn btn-sm btn-primary" id="nav-register-btn">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
