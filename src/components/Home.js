import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from './ProductCard';

const HERO_IMG = 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80';

const TRUST = [
  { icon: '🚚', title: 'Free Delivery ₹500+', sub: 'Pan-India in 2–4 days' },
  { icon: '✅', title: 'Lab-Tested Quality', sub: 'Every batch quality checked' },
  { icon: '💰', title: 'Direct Farm Prices', sub: 'No middlemen, honest MRP' },
  { icon: '↩️', title: 'Easy Replacement', sub: 'Damaged pack? We replace it' },
];

const WHY = [
  { icon: '🌾', title: 'Direct From Farmers', text: 'We buy directly from farming belts in Punjab, Haryana, AP, TN & Kerala — fresher rice, fairer prices for you.' },
  { icon: '🔬', title: '3-Stage Quality Check', text: 'Moisture, grain length and purity are checked at intake, packing and dispatch. Nothing below grade reaches you.' },
  { icon: '📦', title: 'Sealed, Hygienic Packs', text: 'Food-grade sealed packaging in 1kg to 25kg sizes. Bulk packs carry GST invoice for hotels & caterers.' },
  { icon: '🚚', title: 'Fast, Tracked Delivery', text: 'Same-day dispatch before 4 PM. Live tracking on WhatsApp & SMS till the grain reaches your door.' },
  { icon: '🏨', title: 'HoReCa & Catering', text: 'Special wholesale rates for hotels, restaurants, hostels and wedding caterers with dedicated account support.' },
  { icon: '🤝', title: 'Since 2010, 50,000+ Families', text: 'Fifteen years of trust. Most of our orders come from repeat customers and word of mouth.' },
];

const TESTIMONIALS = [
  { name: 'Rajesh Sharma', city: 'Delhi', text: 'Their aged basmati changed my biryani game. Grains stay long and separate, aroma is unreal. Delivery reached in 2 days.' },
  { name: 'Priya Kapoor', city: 'Mumbai · Restaurant Owner', text: 'We run a 120-seat restaurant and buy 25kg packs every week. Consistent quality for 3 years — that is rare in rice.' },
  { name: 'Lakshmi Narayanan', city: 'Chennai', text: 'Idli rice ferments perfectly even in winter. Soft idlis every single time. My mother-in-law finally approves!' },
];

const FAQS = [
  { q: 'How long does delivery take?', a: 'Orders placed before 4 PM are dispatched the same day. Metro cities: 2–3 days, rest of India: 3–5 days. Delivery is FREE above ₹500 (₹49 below that).' },
  { q: 'Is bulk pricing available for hotels & caterers?', a: 'Yes — 10kg and 25kg packs carry up to 12% bulk discount, plus extra quote-based pricing for 100kg+ monthly orders. GST invoice is provided. Visit our Bulk Orders page or WhatsApp us.' },
  { q: 'What payment methods do you accept?', a: 'UPI, credit/debit cards, net banking, wallets and Cash on Delivery (COD) on orders up to ₹5,000.' },
  { q: 'What if my pack arrives damaged or I don\'t like the quality?', a: 'Send us a photo on WhatsApp within 48 hours and we will arrange a free replacement or refund — no questions asked.' },
  { q: 'Which rice is best for biryani vs daily meals?', a: 'For biryani, choose Premium Aged Basmati (extra-long grains) or Jeerakasala for Malabar style. For everyday meals, Sonamasuri and Ponni are soft, fast-cooking and budget-friendly.' },
];

function Home() {
  const [openFaq, setOpenFaq] = useState(0);
  const bestsellers = PRODUCTS.filter(p => [1, 3, 6, 5].includes(p.id));
  const catCount = (id) => PRODUCTS.filter(p => p.category === id).length;

  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div>
            <span className="hero-badge">🏆 India&apos;s Trusted Rice Store · Since 2010</span>
            <h1>Premium Rice,<br /><span className="hl">Direct From Farms</span><br />To Your Home</h1>
            <p className="lead">12 handpicked varieties — aged basmati, everyday sonamasuri, Kerala red matta and more. Lab-tested, sealed fresh and delivered across India.</p>
            <div className="hero-btns">
              <Link to="/products" className="btn btn-amber btn-lg">Shop Rice Varieties →</Link>
              <Link to="/services" className="btn btn-white btn-lg">Bulk / Hotel Orders</Link>
            </div>
            <div className="hero-stats">
              <div><b>15+</b><span>Years Experience</span></div>
              <div><b>50,000+</b><span>Happy Customers</span></div>
              <div><b>4.7★</b><span>Average Rating</span></div>
              <div><b>28</b><span>States Delivered</span></div>
            </div>
          </div>
          <div className="hero-img">
            <img src={HERO_IMG} alt="Premium rice" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            <div className="hero-card">
              <span style={{ fontSize: 28 }}>🍚</span>
              <div><b>Aged Basmati</b><span>from ₹118/kg · 18-month aged</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="trust">
        <div className="container">
          {TRUST.map(t => (
            <div className="trust-item" key={t.title}>
              <div className="ic">{t.icon}</div>
              <div><b>{t.title}</b><span>{t.sub}</span></div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Shop by Category</span>
            <h2>Find Your Perfect Rice</h2>
            <p>From festive biryani basmati to everyday soft rice — picked for how India actually cooks.</p>
          </div>
          <div className="cat-grid">
            {CATEGORIES.filter(c => c.id !== 'all').map(c => (
              <Link key={c.id} to={`/products?cat=${c.id}`} className="cat-tile">
                <span className="ic">{c.icon}</span>
                <b>{c.label}</b>
                <span>{catCount(c.id)} varieties</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BESTSELLERS */}
      <section className="section" style={{ background: '#fff', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Customer Favourites</span>
            <h2>Bestselling Rice</h2>
            <p>Reorder rates above 85% — these are the packs India keeps coming back for.</p>
          </div>
          <div className="grid-products">
            {bestsellers.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <Link to="/products" className="btn btn-dark btn-lg">View All 12 Varieties →</Link>
          </div>
        </div>
      </section>

      {/* OFFER */}
      <section className="section">
        <div className="container">
          <div className="offer-banner">
            <div>
              <h2>🎉 First Order? Get 15% Off</h2>
              <p>Use code <span className="offer-code">FIRST15</span> on orders above ₹799. Plus <b>RICE10</b> gives 10% off above ₹499 — every single order. Free delivery above ₹500 always.</p>
              <Link to="/products" className="btn btn-white btn-lg">Grab the Offer</Link>
            </div>
            <div style={{ fontSize: 110, textAlign: 'center' }}>🌾</div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why NVS Rice Mart</span>
            <h2>The Grain of Trust</h2>
            <p>We obsess over what happens before the bag is sealed, so you don&apos;t have to worry after it opens.</p>
          </div>
          <div className="why-grid">
            {WHY.map(w => (
              <div className="why-card" key={w.title}>
                <div className="ic">{w.icon}</div>
                <h3>{w.title}</h3><p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" style={{ background: '#fff', borderTop: '1px solid var(--line)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Testimonials</span>
            <h2>What India Says About Us</h2>
          </div>
          <div className="testi-grid">
            {TESTIMONIALS.map(t => (
              <div className="testi" key={t.name}>
                <div className="stars">★★★★★</div>
                <p>“{t.text}”</p>
                <div className="who">
                  <div className="avatar">{t.name.split(' ').map(x => x[0]).join('')}</div>
                  <div><b>{t.name}</b><span>{t.city}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + BULK */}
      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>Questions? Answered.</h2>
          </div>
          {FAQS.map((f, i) => (
            <div className="faq-item" key={f.q}>
              <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                {f.q}<span>{openFaq === i ? '−' : '+'}</span>
              </button>
              {openFaq === i && <div className="faq-a">{f.a}</div>}
            </div>
          ))}

          <div className="bulk-strip" style={{ marginTop: 36 }}>
            <div>
              <h2>Running a hotel, hostel or catering?</h2>
              <p>Get wholesale 25kg pricing, monthly billing and a dedicated manager. Quote within 4 working hours.</p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/services" className="btn btn-amber btn-lg">Get Bulk Quote</Link>
              <a className="btn btn-white btn-lg" href="https://wa.me/919876543210?text=Hi%2C%20I%20need%20bulk%20rice%20pricing" target="_blank" rel="noopener noreferrer">💬 WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
