import React, { useContext, useMemo, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { PRODUCTS, CATEGORIES, priceForPack, mrpForPack, formatINR } from '../data/products';
import { CartContext } from '../App';
import ProductCard from './ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, wishlist, toggleWishlist } = useContext(CartContext);
  const product = PRODUCTS.find(p => String(p.id) === String(id));
  const [pack, setPack] = useState(null);
  const [qty, setQty] = useState(1);
  const [imgOk, setImgOk] = useState(true);

  const selectedPack = useMemo(() => {
    if (!product) return 1;
    return pack && product.packs.includes(pack) ? pack : (product.packs.includes(5) ? 5 : product.packs[0]);
  }, [product, pack]);

  if (!product) {
    return (
      <div className="section"><div className="container">
        <div className="empty-box">
          <div className="big">🌾</div><h2>Product not found</h2>
          <Link to="/products" className="btn btn-primary">Browse All Rice</Link>
        </div>
      </div></div>
    );
  }

  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const cat = CATEGORIES.find(c => c.id === product.category);
  const wished = wishlist.includes(product.id);

  const buyNow = () => { addToCart(product, selectedPack, qty); navigate('/cart'); };

  return (
    <div className="section" style={{ paddingTop: 28 }}>
      <div className="container">
        <div className="crumb">
          <Link to="/">Home</Link> › <Link to="/products">Rice</Link> ›{' '}
          <Link to={`/products?cat=${product.category}`}>{cat?.label}</Link> › {product.name}
        </div>

        <div className="detail-grid">
          <div>
            <div className="detail-media">
              {imgOk && product.image
                ? <img src={product.image} alt={product.name} onError={() => setImgOk(false)} />
                : <span className="pcard-emoji">{product.emoji}</span>}
              {product.badge && <span className="pcard-badge" style={{ fontSize: 13, padding: '6px 14px' }}>{product.badge}</span>}
            </div>
            <div className="spec-grid">
              <div className="spec"><span>Grain Type</span><b>{product.grain}</b></div>
              <div className="spec"><span>Origin</span><b>{product.origin}</b></div>
              <div className="spec"><span>Cooking Time</span><b>{product.cookingTime}</b></div>
              <div className="spec"><span>Best For</span><b>{product.bestFor}</b></div>
            </div>
          </div>

          <div>
            <span className="pcard-cat">{cat?.label}</span>
            <h1 style={{ margin: '6px 0 8px', fontSize: 'clamp(26px,3.6vw,36px)' }}>{product.name}</h1>
            <div className="rating" style={{ fontSize: 15 }}>
              {'★'.repeat(Math.round(product.rating))} {product.rating} ·{' '}
              <span>{product.reviews.toLocaleString('en-IN')} verified reviews</span>
            </div>
            <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: 16 }}>{product.description}</p>

            <ul className="benefits">
              {product.benefits.map(b => <li key={b}>{b}</li>)}
            </ul>

            <div style={{ marginTop: 18 }}>
              <b style={{ fontSize: 14 }}>Select Pack Size</b>
              <div className="pack-row" style={{ marginTop: 8 }}>
                {product.packs.map(p => (
                  <button key={p} className={`pack-chip ${selectedPack === p ? 'sel' : ''}`} onClick={() => setPack(p)} style={{ padding: '10px 16px', fontSize: 14 }}>
                    {p} kg · {formatINR(priceForPack(product, p))}
                  </button>
                ))}
              </div>
            </div>

            <div className="price-row" style={{ marginTop: 16 }}>
              <span className="price" style={{ fontSize: 30 }}>{formatINR(priceForPack(product, selectedPack))}</span>
              <span className="mrp">{formatINR(mrpForPack(product, selectedPack))}</span>
              <span className="perkg">inclusive of all taxes</span>
            </div>

            <div className="qty-row">
              <b style={{ fontSize: 14 }}>Quantity</b>
              <div className="qty-ctl">
                <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(Math.min(99, qty + 1))}>+</button>
              </div>
              <span className="perkg">Total: <b style={{ color: 'var(--ink)' }}>{formatINR(priceForPack(product, selectedPack) * qty)}</b></span>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-lg" style={{ flex: '1 1 180px' }} onClick={() => addToCart(product, selectedPack, qty)}>
                🛒 Add to Cart
              </button>
              <button className="btn btn-amber btn-lg" style={{ flex: '1 1 160px' }} onClick={buyNow}>Buy Now →</button>
              <button className={`btn btn-outline btn-lg ${wished ? '' : ''}`} onClick={() => toggleWishlist(product.id)} style={wished ? { color: 'var(--red)', borderColor: 'var(--red)' } : {}}>
                {wished ? '♥ Saved' : '♡ Wishlist'}
              </button>
            </div>

            <div className="spec-grid" style={{ marginTop: 22 }}>
              <div className="spec"><span>🚚 Delivery</span><b>Free above ₹500 · 2–4 days</b></div>
              <div className="spec"><span>💵 Payment</span><b>UPI, Cards &amp; COD</b></div>
              <div className="spec"><span>↩️ Replacement</span><b>Free if damaged</b></div>
              <div className="spec"><span>📦 Packaging</span><b>Sealed food-grade pack</b></div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div style={{ marginTop: 56 }}>
            <div className="section-head"><h2>You May Also Like</h2></div>
            <div className="grid-products">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
