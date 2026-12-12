import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../App';
import { priceForPack, mrpForPack, discountPct, formatINR } from '../data/products';
import { CATEGORIES } from '../data/products';

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useContext(CartContext);
  const defaultPack = product.packs.includes(5) ? 5 : product.packs[0];
  const [pack, setPack] = useState(defaultPack);
  const [imgOk, setImgOk] = useState(true);
  const wished = wishlist.includes(product.id);
  const cat = CATEGORIES.find(c => c.id === product.category);
  const off = discountPct(product, pack);

  return (
    <div className="pcard">
      <div className="pcard-media">
        {imgOk && product.image
          ? <img src={product.image} alt={product.name} loading="lazy" onError={() => setImgOk(false)} />
          : <span className="pcard-emoji">{product.emoji}</span>}
        {product.badge && <span className="pcard-badge">{product.badge}</span>}
        {off > 0 && <span className="pcard-off">{off}% OFF</span>}
        <button
          className={`wish-btn ${wished ? 'active' : ''}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label="Wishlist"
        >{wished ? '♥' : '♡'}</button>
      </div>
      <div className="pcard-body">
        <span className="pcard-cat">{cat ? cat.label : product.category}</span>
        <Link to={`/product/${product.id}`}><h3 className="pcard-name">{product.name}</h3></Link>
        <p className="pcard-tag">{product.tagline}</p>
        <div className="rating">
          {'★'.repeat(Math.round(product.rating))}<span> {product.rating} ({product.reviews.toLocaleString('en-IN')})</span>
        </div>
        <div className="pack-row">
          {product.packs.map(p => (
            <button key={p} className={`pack-chip ${pack === p ? 'sel' : ''}`} onClick={() => setPack(p)}>
              {p} kg{p >= 10 ? ' · bulk' : ''}
            </button>
          ))}
        </div>
        <div className="price-row">
          <span className="price">{formatINR(priceForPack(product, pack))}</span>
          <span className="mrp">{formatINR(mrpForPack(product, pack))}</span>
          <span className="perkg">₹{product.pricePerKg}/kg</span>
        </div>
        <button className="btn btn-primary btn-block" onClick={() => addToCart(product, pack)}>
          🛒 Add to Cart
        </button>
        <Link to={`/product/${product.id}`} className="btn btn-outline btn-block">View Details</Link>
      </div>
    </div>
  );
}
