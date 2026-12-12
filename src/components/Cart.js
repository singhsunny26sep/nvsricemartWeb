import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../App';
import { formatINR, PROMO_CODES, FREE_DELIVERY_ABOVE, DELIVERY_FEE } from '../data/products';

export function calcTotals(cartItems, promoCode) {
  const subtotal = cartItems.reduce((t, i) => t + i.price * i.quantity, 0);
  const mrpTotal = cartItems.reduce((t, i) => t + (i.mrp || i.price) * i.quantity, 0);
  const promo = promoCode ? PROMO_CODES[promoCode] : null;
  let promoDiscount = 0;
  if (promo && subtotal >= promo.min) {
    promoDiscount = Math.min(promo.max, Math.round(subtotal * promo.pct));
  }
  const afterPromo = subtotal - promoDiscount;
  const delivery = cartItems.length === 0 || afterPromo >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
  return {
    subtotal, mrpTotal, promoDiscount, promo,
    delivery, total: afterPromo + delivery,
    savings: (mrpTotal - subtotal) + promoDiscount,
  };
}

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
  const [promoInput, setPromoInput] = useState('');
  const [promoCode, setPromoCode] = useState(null);
  const [promoMsg, setPromoMsg] = useState(null);

  const totals = calcTotals(cartItems, promoCode);
  const progress = Math.min(100, Math.round((totals.subtotal / FREE_DELIVERY_ABOVE) * 100));

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    const promo = PROMO_CODES[code];
    if (!promo) { setPromoMsg({ ok: false, text: '❌ Invalid promo code. Try RICE10.' }); setPromoCode(null); return; }
    if (totals.subtotal < promo.min) {
      setPromoMsg({ ok: false, text: `❌ ${code} needs a minimum order of ${formatINR(promo.min)}.` });
      setPromoCode(null); return;
    }
    setPromoCode(code);
    setPromoMsg({ ok: true, text: `✓ ${code} applied — ${promo.label}` });
  };

  if (cartItems.length === 0) {
    return (
      <div className="section"><div className="container" style={{ maxWidth: 640 }}>
        <div className="empty-box">
          <div className="big">🛒</div>
          <h2>Your cart is empty</h2>
          <p style={{ color: 'var(--muted)' }}>Add some farm-fresh rice — your kitchen will thank you.</p>
          <Link to="/products" className="btn btn-primary btn-lg">Shop Rice Varieties</Link>
        </div>
      </div></div>
    );
  }

  return (
    <div className="section" style={{ paddingTop: 36 }}>
      <div className="container">
        <h1 style={{ margin: '0 0 6px' }}>🛒 Shopping Cart <span style={{ color: 'var(--muted)', fontSize: 18 }}>({cartItems.length} item{cartItems.length > 1 ? 's' : ''})</span></h1>
        <p style={{ color: 'var(--muted)', marginTop: 0 }}>
          {totals.subtotal >= FREE_DELIVERY_ABOVE
            ? '🎉 You unlocked FREE delivery!'
            : `Add ${formatINR(FREE_DELIVERY_ABOVE - totals.subtotal)} more for FREE delivery`}
        </p>

        <div className="cart-layout">
          <div>
            <div className="panel">
              {cartItems.map(item => (
                <div className="cart-item" key={item.key}>
                  <div className="cart-thumb">
                    {item.image
                      ? <img src={item.image} alt={item.name} onError={(e) => { e.currentTarget.outerHTML = `<span style="font-size:34px">${item.emoji || '🍚'}</span>`; }} />
                      : item.emoji || '🍚'}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <Link to={`/product/${item.id}`} className="nm">{item.name}</Link>
                    <div className="dt">{item.packKg} kg pack · ₹{item.pricePerKg}/kg</div>
                    <button className="remove-link" onClick={() => removeFromCart(item.key)}>🗑 Remove</button>
                  </div>
                  <div className="mini-qty">
                    <button onClick={() => updateQuantity(item.key, item.quantity - 1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.key, item.quantity + 1)}>+</button>
                  </div>
                  <b style={{ minWidth: 84, textAlign: 'right' }}>{formatINR(item.price * item.quantity)}</b>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, flexWrap: 'wrap', gap: 8 }}>
                <Link to="/products" style={{ color: 'var(--green-d)', fontWeight: 700 }}>← Continue shopping</Link>
                <button className="remove-link" onClick={clearCart}>Clear cart</button>
              </div>
            </div>

            <div className="panel">
              <h3>🎟️ Have a promo code?</h3>
              <div className="promo-row">
                <input value={promoInput} onChange={(e) => setPromoInput(e.target.value)} placeholder="e.g. RICE10" onKeyDown={(e) => e.key === 'Enter' && applyPromo()} />
                <button className="btn btn-dark" onClick={applyPromo}>Apply</button>
              </div>
              {promoMsg && <div className={`promo-msg ${promoMsg.ok ? 'ok' : 'err'}`}>{promoMsg.text}</div>}
              <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 0 }}>
                Try <b>RICE10</b> (10% off ₹499+) · <b>FIRST15</b> (15% off ₹799+) · <b>BULK20</b> (20% off ₹2,000+)
              </p>
            </div>
          </div>

          <div className="panel" style={{ position: 'sticky', top: 96 }}>
            <h3>Order Summary</h3>
            <div className="freebar"><i style={{ width: `${progress}%` }} /></div>
            <div className="summary-row"><span>Subtotal</span><b>{formatINR(totals.subtotal)}</b></div>
            <div className="summary-row"><span>MRP savings</span><span style={{ color: 'var(--green)' }}>− {formatINR(totals.mrpTotal - totals.subtotal)}</span></div>
            {totals.promoDiscount > 0 && (
              <div className="summary-row"><span>Promo ({promoCode})</span><span style={{ color: 'var(--green)' }}>− {formatINR(totals.promoDiscount)}</span></div>
            )}
            <div className="summary-row">
              <span>Delivery</span>
              <b style={{ color: totals.delivery === 0 ? 'var(--green)' : undefined }}>{totals.delivery === 0 ? 'FREE' : formatINR(totals.delivery)}</b>
            </div>
            <div className="summary-row grand"><span>Grand Total</span><span>{formatINR(totals.total)}</span></div>
            {totals.savings > 0 && <p style={{ color: 'var(--green-d)', fontWeight: 700, fontSize: 13.5, margin: '8px 0 0' }}>🎉 You are saving {formatINR(totals.savings)} on this order</p>}
            <Link to={`/checkout${promoCode ? `?promo=${promoCode}` : ''}`} className="btn btn-primary btn-lg btn-block" style={{ marginTop: 18 }}>
              Proceed to Checkout →
            </Link>
            <p style={{ fontSize: 12.5, color: 'var(--muted)', textAlign: 'center', margin: '12px 0 0' }}>🔒 Secure checkout · UPI, Cards &amp; Cash on Delivery</p>
          </div>
        </div>
      </div>
    </div>
  );
}
