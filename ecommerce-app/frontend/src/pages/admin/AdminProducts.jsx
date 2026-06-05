import { useState, useEffect } from 'react';
import { adminGetProducts, adminCreateProduct, adminUpdateProduct, adminDeleteProduct, getCategories } from '../../services/api';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import './Admin.css';

const emptyForm = { name: '', description: '', price: '', stockQuantity: '', imageUrl: '', categoryId: '' };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    Promise.all([adminGetProducts(), getCategories()])
      .then(([{ data: p }, { data: c }]) => { setProducts(p); setCategories(c); })
      .finally(() => setLoading(false));
  }, []);

  const openCreate = () => { setEditProduct(null); setForm(emptyForm); setShowForm(true); };
  const openEdit = (p) => {
    setEditProduct(p);
    setForm({ name: p.name, description: p.description || '', price: p.price, stockQuantity: p.stockQuantity, imageUrl: p.imageUrl || '', categoryId: p.category?.id || '' });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = { ...form, price: parseFloat(form.price), stockQuantity: parseInt(form.stockQuantity), categoryId: form.categoryId || null };
      if (editProduct) {
        const { data } = await adminUpdateProduct(editProduct.id, payload);
        setProducts(prev => prev.map(p => p.id === editProduct.id ? data : p));
      } else {
        const { data } = await adminCreateProduct(payload);
        setProducts(prev => [data, ...prev]);
      }
      setShowForm(false);
    } catch (err) { alert(err.response?.data?.message || 'Failed to save product'); }
    finally { setSubmitting(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await adminDeleteProduct(id);
      setProducts(prev => prev.filter(p => p.id !== id));
    } catch (err) { alert('Failed to delete product'); }
  };

  if (loading) return <div className="spinner-container"><div className="spinner"></div></div>;

  return (
    <div className="page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 className="page-title">Manage Products</h1>
            <p className="page-subtitle">{products.length} products total</p>
          </div>
          <button className="btn btn-primary" onClick={openCreate} id="add-product-btn">
            <Plus size={16} /> Add Product
          </button>
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="modal-overlay">
            <div className="modal-card card">
              <div className="modal-header">
                <h2>{editProduct ? 'Edit Product' : 'Add New Product'}</h2>
                <button className="modal-close" onClick={() => setShowForm(false)}><X size={20} /></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Product Name *</label>
                    <input className="form-control" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required id="product-name-input" />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <select className="form-control" value={form.categoryId} onChange={e => setForm({...form, categoryId: e.target.value})} id="product-category-input">
                      <option value="">-- Select Category --</option>
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Price ($) *</label>
                    <input type="number" step="0.01" className="form-control" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required min="0" id="product-price-input" />
                  </div>
                  <div className="form-group">
                    <label>Stock Quantity *</label>
                    <input type="number" className="form-control" value={form.stockQuantity} onChange={e => setForm({...form, stockQuantity: e.target.value})} required min="0" id="product-stock-input" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea className="form-control" rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})} id="product-desc-input" />
                </div>
                <div className="form-group">
                  <label>Image URL</label>
                  <input className="form-control" value={form.imageUrl} onChange={e => setForm({...form, imageUrl: e.target.value})} placeholder="https://..." id="product-image-input" />
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary" disabled={submitting} id="save-product-btn">
                    {submitting ? 'Saving...' : editProduct ? 'Update Product' : 'Create Product'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Products Table */}
        <div className="card">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    <td><img src={p.imageUrl || 'https://via.placeholder.com/50'} alt={p.name} style={{ width:50, height:50, objectFit:'cover', borderRadius:8 }} /></td>
                    <td><strong>{p.name}</strong></td>
                    <td>{p.category?.name || '—'}</td>
                    <td>${p.price?.toFixed(2)}</td>
                    <td>{p.stockQuantity}</td>
                    <td><span className={`badge ${p.active ? 'badge-success' : 'badge-danger'}`}>{p.active ? 'Active' : 'Inactive'}</span></td>
                    <td>
                      <div style={{ display:'flex', gap:'0.5rem' }}>
                        <button className="btn btn-sm btn-secondary" onClick={() => openEdit(p)} id={`edit-product-${p.id}`}><Edit2 size={13} /></button>
                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)} id={`delete-product-${p.id}`}><Trash2 size={13} /></button>
                      </div>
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
