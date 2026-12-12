import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CartContext } from '../App';
import { calcTotals } from './Cart';
import { formatINR, PROMO_CODES } from '../data/products';

export default function Checkout() {
  const { cartItems, clearCart } = useContext(CartContext);
  const [params] = useSearchParams();
  const promoParam = params.get('promo');
  const [promoCode, setPromoCode] = useState(
    promoParam && PROMO_CODES[promoParam] ? promoParam : null
  );
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', city: '', pincode: '', note: '' });
  const [payment, setPayment] = useState('cod');
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  useEffect(() => { if (promoParam && PROMO_CODES[promoParam]) setPromoCode(promoParam); }, [promoParam]);

  const totals = useMemo(() => calcTotals(cartItems, promoCode), [cartItems, promoCode]);

  if (order) {
    return (
      <div className="section"><div className="container">
        <div className="success-box">
          <div className="tick">✓</div>
          <h1 style={{ margin: '0 0 8px' }}>Order Placed Successfully!</h1>
          <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>
            Thank you, <b>{order.name}</b>! Your order <b style={{ color: 'var(--green-d)' }}>{order.id}</b> is confirmed.
            <br />Payment: <b>{order.paymentLabel}</b> · Amount: <b>{formatINR(order.total)}</b>
            <br />Expected delivery: <b>{order.eta}</b>
            <br />Tracking details will be sent to {order.phone} on WhatsApp &amp; SMS.
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 20 }}>
            <Link to="/products" className="btn btn-primary">Continue Shopping</Link>
            <a className="btn btn-outline" href={`https://wa.me/919876543210?text=Hi%2C%20my%20order%20${order.id}%20was%20just%20placed`} target="_blank" rel="noopener noreferrer">💬 Track on WhatsApp</a>
          </div>
        </div>
      </div></div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="section"><div className="container" style={{ maxWidth: 640 }}>
        <div className="empty-box">
          <div className="big">🛒</div><h2>Your cart is empty</h2>
          <p style={{ color: 'var(--muted)' }}>Add rice first, then checkout.</p>
          <Link to="/products" className="btn btn-primary btn-lg">Shop Rice</Link>
        </div>
      </div></div>
    );
  }

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const placeOrder = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 3) errs.name = 'Enter your full name';
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) errs.phone = 'Enter a valid 10-digit Indian mobile number';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Invalid email';
    if (form.address.trim().length < 10) errs.address = 'Please enter complete address with house no. & landmark';
    if (form.city.trim().length < 2) errs.city = 'Enter city';
    if (!/^\d{6}$/.test(form.pincode)) errs.pincode = 'Enter 6-digit PIN code';
    setErrors(errs);
    if (Object.keys(errs).length) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }

    const etaDate = new Date(Date.now() + 3 * 24 * 3600 * 1000);
    const newOrder = {
      id: 'NVS' + Date.now().toString().slice(-8),
      name: form.name, phone: form.phone,
      total: totals.total,
      paymentLabel: { cod: 'Cash on Delivery', upi: 'UPI (pay on delivery link)', card: 'Card (pay on delivery link)' }[payment],
      eta: etaDate.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }),
      items: cartItems.map(i => ({ name: i.name, packKg: i.packKg, quantity: i.quantity, price: i.price })),
      placedAt: new Date().toISOString(),
    };
    try {
      const prev = JSON.parse(localStorage.getItem('nvs_orders') || '[]');
      localStorage.setItem('nvs_orders', JSON.stringify([newOrder, ...prev]));
    } catch {}
    setOrder(newOrder);
    clearCart();
    window.scrollTo(0, 0);
  };

  const field = (label, key, opts = {}) => (
    <div className={`field ${opts.full ? 'full' : ''}`}>
      <label>{label} {opts.required !== false && <span style={{ color: 'var(--red)' }}>*</span>}</label>
      <input
        value={form[key]}
        onChange={(e) => set(key, e.target.value)}
        placeholder={opts.placeholder || ''}
        inputMode={opts.inputMode}
        maxLength={opts.maxLength}
        style={errors[key] ? { borderColor: 'var(--red)' } : {}}
      />
      {errors[key] && <span style={{ color: 'var(--red)', fontSize: 12.5 }}>{errors[key]}</span>}
    </div>
  );

  return (
    <div className="section" style={{ paddingTop: 36 }}>
      <div className="container">
        <h1 style={{ margin: '0 0 24px' }}>🔒 Checkout</h1>
        <form onSubmit={placeOrder} noValidate>
          <div className="cart-layout">
            <div>
              <div className="panel">
                <h3>📍 Delivery Details</h3>
                <div className="form-grid">
                  {field('Full Name', 'name', { placeholder: 'e.g. Rahul Verma' })}
                  {field('Mobile Number', 'phone', { placeholder: '10-digit mobile', inputMode: 'numeric', maxLength: 10 })}
                  {field('Email (for invoice)', 'email', { placeholder: 'you@example.com', required: false })}
                  {field('City', 'city', { placeholder: 'e.g. Indore' })}
                  <div className="field full">
                    <label>Full Address <span style={{ color: 'var(--red)' }}>*</span></label>
                    <textarea rows="3" value={form.address} onChange={(e) => set('address', e.target.value)} placeholder="House no., street, area, landmark…" style={errors.address ? { borderColor: 'var(--red)' } : {}} />
                    {errors.address && <span style={{ color: 'var(--red)', fontSize: 12.5 }}>{errors.address}</span>}
                  </div>
                  {field('PIN Code', 'pincode', { placeholder: '6-digit PIN', inputMode: 'numeric', maxLength: 6 })}
                  {field('Order Note (optional)', 'note', { placeholder: 'e.g. Deliver after 6 PM', required: false })}
                </div>
              </div>

              <div className="panel">
                <h3>💳 Payment Method</h3>
                {[
                  { id: 'cod', icon: '💵', title: 'Cash on Delivery', sub: 'Pay at your doorstep — UPI or cash. Recommended.' },
                  { id: 'upi', icon: '📱', title: 'UPI', sub: 'We will send a secure UPI payment link on WhatsApp after ordering.' },
                  { id: 'card', icon: '💳', title: 'Card / Net Banking', sub: 'Secure payment link sent after order confirmation.' },
                ].map(p => (
                  <label key={p.id} className={`pay-opt ${payment === p.id ? 'sel' : ''}`}>
                    <input type="radio" name="pay" checked={payment === p.id} onChange={() => setPayment(p.id)} style={{ marginTop: 3 }} />
                    <span style={{ fontSize: 22 }}>{p.icon}</span>
                    <span><b>{p.title}</b><span>{p.sub}</span></span>
                  </label>
                ))}
              </div>
            </div>

            <div className="panel" style={{ position: 'sticky', top: 96 }}>
              <h3>Your Order ({cartItems.length})</h3>
              {cartItems.map(i => (
                <div className="summary-row" key={i.key} style={{ alignItems: 'flex-start' }}>
                  <span>{i.name}<br /><span style={{ fontSize: 12.5, color: 'var(--muted)' }}>{i.packKg}kg × {i.quantity}</span></span>
                  <b>{formatINR(i.price * i.quantity)}</b>
                </div>
              ))}
              <div className="summary-row"><span>Subtotal</span><span>{formatINR(totals.subtotal)}</span></div>
              {totals.promoDiscount > 0 && (
                <div className="summary-row"><span>Promo ({promoCode})</span><span style={{ color: 'var(--green)' }}>− {formatINR(totals.promoDiscount)}</span></div>
              )}
              <div className="summary-row"><span>Delivery</span><b style={{ color: totals.delivery === 0 ? 'var(--green)' : undefined }}>{totals.delivery === 0 ? 'FREE' : formatINR(totals.delivery)}</b></div>
              <div className="summary-row grand"><span>To Pay</span><span>{formatINR(totals.total)}</span></div>
              <button type="submit" className="btn btn-primary btn-lg btn-block" style={{ marginTop: 16 }}>
                Place Order · {formatINR(totals.total)}
              </button>
              <Link to="/cart" style={{ display: 'block', textAlign: 'center', marginTop: 12, fontWeight: 700, color: 'var(--green-d)' }}>← Back to cart</Link>
              <p style={{ fontSize: 12.5, color: 'var(--muted)', textAlign: 'center', margin: '10px 0 0' }}>By ordering you agree to our delivery &amp; replacement policy.</p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
