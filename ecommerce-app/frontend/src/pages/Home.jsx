import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Shield, Zap, Star } from 'lucide-react';
import './Home.css';

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container hero-content">
          <div className="hero-badge">🎉 New Collection Available</div>
          <h1 className="hero-title">
            Shop the Future,<br />
            <span className="gradient-text">Delivered Today</span>
          </h1>
          <p className="hero-subtitle">
            Discover thousands of premium products from electronics to fashion.
            Fast shipping, secure checkout, and hassle-free returns.
          </p>
          <div className="hero-cta">
            <Link to="/products" className="btn btn-primary" id="hero-shop-btn">
              Start Shopping <ArrowRight size={18} />
            </Link>
            <Link to="/register" className="btn btn-secondary" id="hero-register-btn">
              Create Account
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat"><span className="stat-num">10K+</span><span>Products</span></div>
            <div className="stat-divider"></div>
            <div className="stat"><span className="stat-num">50K+</span><span>Customers</span></div>
            <div className="stat-divider"></div>
            <div className="stat"><span className="stat-num">99%</span><span>Satisfaction</span></div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            {[
              { icon: <Zap size={28} />, title: 'Fast Delivery', desc: 'Get your orders delivered within 2-3 business days nationwide.' },
              { icon: <Shield size={28} />, title: 'Secure Payments', desc: 'All transactions are encrypted and secured with JWT authentication.' },
              { icon: <Star size={28} />, title: 'Premium Quality', desc: 'Curated collection of top-quality products from trusted brands.' },
              { icon: <ShoppingBag size={28} />, title: 'Easy Returns', desc: 'No-hassle 30-day return policy for all eligible purchases.' },
            ].map((f, i) => (
              <div key={i} className="feature-card card fade-in">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <h2>Ready to start shopping?</h2>
            <p>Join thousands of happy customers today.</p>
          </div>
          <Link to="/products" className="btn btn-primary" id="cta-shop-btn">
            Browse All Products <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
