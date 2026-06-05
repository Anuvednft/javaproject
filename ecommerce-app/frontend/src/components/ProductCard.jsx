import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    try {
      setAdding(true);
      await addItem(product.id, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="product-card fade-in" onClick={() => navigate(`/products/${product.id}`)}>
      <div className="product-image-wrapper">
        <img
          src={product.imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'}
          alt={product.name}
          className="product-image"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }}
        />
        {product.stockQuantity === 0 && <div className="out-of-stock-badge">Out of Stock</div>}
        {product.category && (
          <div className="category-chip">{product.category.name}</div>
        )}
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">
          {product.description?.slice(0, 70)}{product.description?.length > 70 ? '...' : ''}
        </p>

        <div className="product-footer">
          <div className="product-price">${product.price?.toFixed(2)}</div>
          <button
            className={`btn btn-sm ${added ? 'btn-success' : 'btn-primary'}`}
            onClick={handleAddToCart}
            disabled={adding || product.stockQuantity === 0}
            id={`add-to-cart-${product.id}`}
          >
            <ShoppingCart size={14} />
            {adding ? 'Adding...' : added ? '✓ Added' : 'Add'}
          </button>
        </div>

        <div className="product-stock">
          <span className={product.stockQuantity > 10 ? 'stock-ok' : product.stockQuantity > 0 ? 'stock-low' : 'stock-none'}>
            {product.stockQuantity > 0 ? `${product.stockQuantity} in stock` : 'Out of stock'}
          </span>
        </div>
      </div>
    </div>
  );
}
