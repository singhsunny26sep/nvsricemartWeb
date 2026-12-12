import React, { useMemo, useState, useContext } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { CartContext } from '../App';
import ProductCard from './ProductCard';

function Products() {
  const [params, setParams] = useSearchParams();
  const { wishlist } = useContext(CartContext);
  const cat = params.get('cat') || 'all';
  const q = params.get('q') || '';
  const favOnly = params.get('fav') === '1';
  const [sort, setSort] = useState('popular');

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'all') next.delete(key); else next.set(key, value);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    let out = PRODUCTS.slice();
    if (favOnly) out = out.filter(p => wishlist.includes(p.id));
    if (cat !== 'all') out = out.filter(p => p.category === cat);
    if (q.trim()) {
      const s = q.trim().toLowerCase();
      out = out.filter(p =>
        `${p.name} ${p.tagline} ${p.description} ${p.bestFor}`.toLowerCase().includes(s));
    }
    switch (sort) {
      case 'price-low': out.sort((a, b) => a.pricePerKg - b.pricePerKg); break;
      case 'price-high': out.sort((a, b) => b.pricePerKg - a.pricePerKg); break;
      case 'rating': out.sort((a, b) => b.rating - a.rating); break;
      case 'discount': out.sort((a, b) => (b.mrpPerKg - b.pricePerKg) / b.mrpPerKg - (a.mrpPerKg - a.pricePerKg) / a.mrpPerKg); break;
      default: out.sort((a, b) => b.reviews - a.reviews);
    }
    return out;
  }, [cat, q, sort, favOnly, wishlist]);

  return (
    <div>
      <div className="page-head">
        <div className="container">
          <h1>{favOnly ? '♥ Your Wishlist' : cat === 'all' ? 'All Rice Varieties' : `${CATEGORIES.find(c => c.id === cat)?.label || 'Rice'}`}</h1>
          <p>Lab-tested, sealed fresh and delivered across India. Free delivery above ₹500 · COD available.</p>
        </div>
      </div>

      <div className="toolbar">
        <div className="container">
          <div className="search-box">
            <span>🔍</span>
            <input
              value={q}
              onChange={(e) => setParam('q', e.target.value)}
              placeholder="Search rice — e.g. basmati, idli, brown…"
            />
          </div>
          <select className="sort-sel" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="popular">Sort: Most Popular</option>
            <option value="price-low">Price: Low → High</option>
            <option value="price-high">Price: High → Low</option>
            <option value="rating">Highest Rated</option>
            <option value="discount">Biggest Discount</option>
          </select>
        </div>
        <div className="container" style={{ paddingTop: 0 }}>
          <div className="pills">
            {CATEGORIES.map(c => (
              <button
                key={c.id}
                className={`pill ${cat === c.id && !favOnly ? 'sel' : ''}`}
                onClick={() => { setParam('cat', c.id); setParam('fav', ''); }}
              >{c.icon} {c.label}</button>
            ))}
          </div>
          <span className="result-count">{list.length} product{list.length !== 1 ? 's' : ''} found</span>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {list.length === 0 ? (
            <div className="empty-box">
              <div className="big">🔍</div>
              <h2>No rice matched your search</h2>
              <p style={{ color: 'var(--muted)' }}>{favOnly ? 'Tap ♡ on any product to save it here.' : 'Try a different name or category.'}</p>
              <Link to="/products" className="btn btn-primary" onClick={() => setParams({})}>See All Rice</Link>
            </div>
          ) : (
            <div className="grid-products">
              {list.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Products;
