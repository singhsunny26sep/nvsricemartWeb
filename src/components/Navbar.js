import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CartContext } from '../App';

function Navbar() {
  const { cartCount, wishlist } = useContext(CartContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const submitSearch = (e) => {
    e.preventDefault();
    setOpen(false);
    navigate(q.trim() ? `/products?q=${encodeURIComponent(q.trim())}` : '/products');
  };

  const links = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Shop Rice' },
    { to: '/services', label: 'Bulk Orders' },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <div className="topbar">
        <div className="container">
          <span>🚚 <b>FREE delivery</b> on orders above ₹500 · Pan-India shipping</span>
          <span>📞 +91 98765 43210 &nbsp;|&nbsp; Use code <b>RICE10</b> for 10% off</span>
        </div>
      </div>
      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" className="navbar-brand" onClick={() => setOpen(false)}>
            <div className="logo-badge">🌾</div>
            <div className="brand-text">
              <h1>NVS <span>Rice Mart</span></h1>
              <p>Premium Rice Since 2010</p>
            </div>
          </Link>

          <form className="nav-search" onSubmit={submitSearch}>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search basmati, sonamasuri, ponni…" />
            <button type="submit" aria-label="Search">🔍</button>
          </form>

          <div className="navbar-links">
            {links.map(l => (
              <Link key={l.to} to={l.to} className={`nav-link ${isActive(l.to) ? 'active' : ''}`}>{l.label}</Link>
            ))}
            <Link to="/products?fav=1" className="nav-link" title="Wishlist">♥ {wishlist.length > 0 && `(${wishlist.length})`}</Link>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/cart" className={`cart-link ${isActive('/cart') ? 'active' : ''}`}>
              🛒 Cart
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </div>

          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">{open ? '✕' : '☰'}</button>
        </div>
        <div className={`mobile-menu ${open ? 'open' : ''}`}>
          <form className="nav-search" style={{ display: 'flex', maxWidth: 'none', marginBottom: 8 }} onSubmit={submitSearch}>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search rice varieties…" />
            <button type="submit">🔍</button>
          </form>
          {links.map(l => (
            <Link key={l.to} to={l.to} className={`nav-link ${isActive(l.to) ? 'active' : ''}`} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <Link to="/login" className="nav-link" onClick={() => setOpen(false)}>Login / Sign Up</Link>
          <Link to="/cart" className="nav-link" onClick={() => setOpen(false)}>🛒 Cart ({cartCount})</Link>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
