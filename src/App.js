import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Products from './components/Products';
import ProductDetail from './components/ProductDetail';
import Services from './components/Services';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Analytics from './components/Analytics';
import Settings from './components/Settings';
import PrivacyPolicy from './components/PrivacyPolicy';
import Login from './components/Login';
import { priceForPack, mrpForPack } from './data/products';
import './components/Shop.css';

export const CartContext = React.createContext();

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div className="section"><div className="container">
      <div className="empty-box">
        <div className="big">🌾</div>
        <h2>Page not found</h2>
        <p style={{ color: 'var(--muted)' }}>The page you are looking for does not exist.</p>
        <Link to="/" className="btn btn-primary">Go to Home</Link>
      </div>
    </div></div>
  );
}

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch { return fallback; }
}

function App() {
  const [cartItems, setCartItems] = useState(() => load('nvs_cart', []));
  const [wishlist, setWishlist] = useState(() => load('nvs_wishlist', []));
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => { localStorage.setItem('nvs_cart', JSON.stringify(cartItems)); }, [cartItems]);
  useEffect(() => { localStorage.setItem('nvs_wishlist', JSON.stringify(wishlist)); }, [wishlist]);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };

  const addToCart = (product, packKg, qty = 1) => {
    const pack = packKg || (product.packs && product.packs.includes(5) ? 5 : (product.packs || [1])[0]);
    const key = `${product.id}-${pack}`;
    setCartItems(prev => {
      const ex = prev.find(i => i.key === key);
      if (ex) return prev.map(i => i.key === key ? { ...i, quantity: i.quantity + qty } : i);
      return [...prev, {
        key,
        id: product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        image: product.image,
        emoji: product.emoji,
        packKg: pack,
        price: product.priceForPack ? product.priceForPack : priceForPack(product, pack),
        mrp: product.mrpForPack ? product.mrpForPack : mrpForPack(product, pack),
        pricePerKg: product.pricePerKg || product.price,
        quantity: qty,
      }];
    });
    showToast(`✓ ${product.name} (${pack}kg) added to cart`);
  };

  const removeFromCart = (keyOrIndex) => {
    setCartItems(prev => typeof keyOrIndex === 'string'
      ? prev.filter(i => i.key !== keyOrIndex)
      : prev.filter((_, i) => i !== keyOrIndex));
  };

  const updateQuantity = (keyOrIndex, quantity) => {
    const q = Math.max(1, Math.min(99, Number(quantity) || 1));
    setCartItems(prev => prev.map((item, i) =>
      (typeof keyOrIndex === 'string' ? item.key === keyOrIndex : i === keyOrIndex)
        ? { ...item, quantity: q } : item));
  };

  const clearCart = () => setCartItems([]);

  const toggleWishlist = (id) => {
    setWishlist(prev => {
      const has = prev.includes(id);
      if (!has) showToast('♥ Added to wishlist');
      return has ? prev.filter(x => x !== id) : [...prev, id];
    });
  };

  const totalPrice = cartItems.reduce((t, i) => t + i.price * i.quantity, 0);
  const totalMrp = cartItems.reduce((t, i) => t + (i.mrp || i.price) * i.quantity, 0);
  const cartCount = cartItems.reduce((t, i) => t + i.quantity, 0);

  const cartValue = {
    cartItems, addToCart, removeFromCart, updateQuantity, clearCart,
    totalPrice, totalMrp, cartCount, showToast,
    wishlist, toggleWishlist,
  };

  return (
    <CartContext.Provider value={cartValue}>
      <Router>
        <ScrollToTop />
        <div className="app-wrapper">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/Home" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/products" element={<Products />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/services" element={<Services />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/privacypolicy" element={<PrivacyPolicy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <a className="whatsapp-float" href="https://wa.me/919876543210?text=Hi%20NVS%20Rice%20Mart%2C%20I%20want%20to%20order%20rice" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">💬</a>
          {toast && (
            <div className="toast">
              <span>{toast}</span>
              <Link to="/cart" onClick={() => setToast(null)} style={{ color: '#ffd27a', fontWeight: 800 }}>View Cart →</Link>
            </div>
          )}
        </div>
      </Router>
    </CartContext.Provider>
  );
}

export default App;
