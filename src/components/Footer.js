import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../App';

function Footer() {
  const { showToast } = useContext(CartContext);
  const [email, setEmail] = useState('');

  const subscribe = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) { showToast('⚠ Please enter a valid email'); return; }
    showToast('✓ Subscribed! Offers will land in your inbox.');
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
              <div className="logo-badge">🌾</div>
              <div>
                <b style={{ color: '#fff', fontSize: 19 }}>NVS Rice Mart</b>
                <div style={{ fontSize: 11, letterSpacing: '.06em', textTransform: 'uppercase', color: '#7d9a86' }}>Premium Rice Since 2010</div>
              </div>
            </div>
            <p>Farm-fresh, lab-tested rice varieties sourced directly from farmers across India — delivered to homes, hotels and caterers nationwide.</p>
            <div className="pay-badges">
              <span>UPI</span><span>Visa</span><span>Mastercard</span><span>RuPay</span><span>Net Banking</span><span>COD</span>
            </div>
          </div>

          <div>
            <h4>Shop Rice</h4>
            <Link to="/products?cat=basmati">Basmati Rice</Link>
            <Link to="/products?cat=daily">Daily Rice</Link>
            <Link to="/products?cat=healthy">Healthy &amp; Millet</Link>
            <Link to="/products?cat=south">South Indian</Link>
            <Link to="/products?cat=bulk">Bulk / Wholesale</Link>
          </div>

          <div>
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <Link to="/services">Bulk &amp; Hotel Orders</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/privacypolicy">Privacy Policy</Link>
            <Link to="/login">My Account</Link>
          </div>

          <div>
            <h4>Get Offers on Email</h4>
            <p style={{ marginTop: 0 }}>Weekly price drops, harvest specials and bulk deals. No spam.</p>
            <form className="news-form" onSubmit={subscribe}>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" />
              <button type="submit">Join</button>
            </form>
            <p style={{ marginTop: 16 }}>📍 456 Grain Market, Rice District, India<br />📞 +91 98765 43210<br />✉️ info@nvsricemart.com</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} NVS Rice Mart. All rights reserved. · FSSAI Lic. No. 10012043001234</span>
          <div className="links">
            <Link to="/privacypolicy">Privacy Policy</Link>
            <Link to="/contact">Support</Link>
            <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer">📱 Android App</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
