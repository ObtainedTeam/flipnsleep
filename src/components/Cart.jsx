import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { c, BTN, BTN_SM, rv, FONT_DISPLAY, FONT_SUB, R, SH, T, LH } from '../theme';
import { useCurrency, formatPrice, getPrice } from '../currency.jsx';
import { cartCheckoutUrl, giftsLive, CART_CROSSSELL_ANCHOR, CART_CROSSSELL_CONTEXTUAL } from '../shopify';
import { bundleById, productById, GIFTS, dim, rs } from '../data';
import { Ico } from './Sky';

// Module-level cart store met pub/sub. Items zijn óf een kussenbundel
// { bundleId, qty } óf een variantproduct { productId, size, color, qty }.
// De bundel- en productmethodes raken elkaar niet: bundelitems hebben geen
// productId en omgekeerd, dus de find-filters kruisen nooit.
const listeners = new Set();
export const CartContext = {
  items: [],
  count() { return this.items.reduce((s, i) => s + i.qty, 0); },

  // Kussenbundels
  add(bundleId, qty = 1) {
    const found = this.items.find(i => i.bundleId === bundleId);
    if (found) found.qty += qty;
    else this.items.push({ bundleId, qty });
    this.emit();
  },
  updateQty(bundleId, qty) {
    if (qty <= 0) return this.remove(bundleId);
    const found = this.items.find(i => i.bundleId === bundleId);
    if (found) { found.qty = qty; this.emit(); }
  },
  remove(bundleId) {
    this.items = this.items.filter(i => i.bundleId !== bundleId);
    this.emit();
  },

  // Variantproducten (maat + kleur)
  addProduct(productId, size, color, qty = 1) {
    const found = this.items.find(i => i.productId === productId && i.size === size && i.color === color);
    if (found) found.qty += qty;
    else this.items.push({ productId, size, color, qty });
    this.emit();
  },
  updateProductQty(productId, size, color, qty) {
    if (qty <= 0) return this.removeProduct(productId, size, color);
    const found = this.items.find(i => i.productId === productId && i.size === size && i.color === color);
    if (found) { found.qty = qty; this.emit(); }
  },
  removeProduct(productId, size, color) {
    this.items = this.items.filter(i => !(i.productId === productId && i.size === size && i.color === color));
    this.emit();
  },

  subscribe(fn) { listeners.add(fn); },
  unsubscribe(fn) { listeners.delete(fn); },
  emit() { listeners.forEach(fn => fn([...this.items])); },
};

// Momentopname voor de klantchat: het team ziet in het dashboard wat er in de winkelwagen zit.
if (typeof window !== 'undefined') {
  window.__chatCart = () => {
    const isCA = window.__shopCurrency === 'cad';
    const money = (n) => `$${n.toFixed(2)}${isCA ? ' CAD' : ''}`;
    let total = 0;
    const items = CartContext.items.map(i => {
      const x = i.bundleId ? bundleById(i.bundleId) : productById(i.productId);
      if (!x) return null;
      const unit = getPrice(x, isCA);
      total += unit * i.qty;
      return i.bundleId
        ? { name: 'Signature Cold Pillow', variant: x.label, qty: i.qty, price: money(unit * i.qty) }
        : { name: x.name, variant: [i.size, i.color].filter(Boolean).join(' · '), qty: i.qty, price: money(unit * i.qty) };
    }).filter(Boolean);
    return { items, total: items.length ? money(total) : null };
  };
}

export default function Cart({ isOpen, onClose }) {
  const { symbol, isCA } = useCurrency();
  const [items, setItems] = useState([...CartContext.items]);

  useEffect(() => {
    const update = () => setItems([...CartContext.items]);
    CartContext.subscribe(update);
    return () => CartContext.unsubscribe(update);
  }, []);

  // Normaliseer elk item naar een regel; onbekende id's vallen weg.
  const lines = items.map(i => {
    if (i.bundleId) {
      const b = bundleById(i.bundleId);
      if (!b) return null;
      return {
        type: 'bundle', key: `b:${i.bundleId}`, item: i, qty: i.qty,
        name: 'Signature Cold Pillow', sub: b.label, image: b.image, imgFit: 'cover',
        unit: getPrice(b, isCA), compare: isCA ? b.compareAt.cad : b.compareAt.usd,
        pillows: b.pillows * i.qty,
        dec: () => CartContext.updateQty(i.bundleId, i.qty - 1),
        inc: () => CartContext.updateQty(i.bundleId, i.qty + 1),
        del: () => CartContext.remove(i.bundleId),
      };
    }
    const p = productById(i.productId);
    if (!p) return null;
    const compare = p.compareAt ? (isCA ? p.compareAt.cad : p.compareAt.usd) : null;
    return {
      type: 'product', key: `p:${i.productId}|${i.size}|${i.color}`, item: i, qty: i.qty,
      name: p.name, sub: p.colors.length > 1 ? (p.sizes.length > 1 ? `${i.size} · ${i.color}` : i.color) : i.size, image: p.images[0], imgFit: 'contain',
      unit: getPrice(p, isCA), compare, pillows: 0,
      dec: () => CartContext.updateProductQty(i.productId, i.size, i.color, i.qty - 1),
      inc: () => CartContext.updateProductQty(i.productId, i.size, i.color, i.qty + 1),
      del: () => CartContext.removeProduct(i.productId, i.size, i.color),
    };
  }).filter(Boolean);

  const total = lines.reduce((s, l) => s + l.unit * l.qty, 0);
  const compareTotal = lines.reduce((s, l) => s + (l.compare || l.unit) * l.qty, 0);
  const savings = compareTotal - total;
  const pillowCount = lines.reduce((s, l) => s + l.pillows, 0);
  const onlyPillows = lines.length > 0 && lines.every(l => l.type === 'bundle');
  const onlyOnePlusOne = lines.length > 0 && lines.every(l => l.item.bundleId === '1p1');
  // Gratis cadeaus: vulling per kussen, één oogmasker per bestelling, alleen als de varianten bestaan.
  const gifts = pillowCount > 0 && giftsLive() ? GIFTS : [];

  // Cross-sell: comforter-anker + contextuele deken/lakens die nog niet in de mand zitten.
  const inCartIds = new Set(items.map(i => i.productId).filter(Boolean));
  const recs = [CART_CROSSSELL_ANCHOR, ...CART_CROSSSELL_CONTEXTUAL]
    .filter(id => !inCartIds.has(id))
    .map(productById).filter(Boolean).slice(0, 2);

  const handleCheckout = () => {
    if (items.length === 0) return;
    window.location.href = cartCheckoutUrl(items);
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 200 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(20,16,64,.55)' }} />
      <aside className="r-w" style={{ position: 'absolute', top: 0, right: 0, bottom: 0, ...rv('w', 420, '100%'), background: c.cream, display: 'flex', flexDirection: 'column', boxShadow: SH.float }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 20px', background: c.navy, color: c.white }}>
          <span style={{ fontFamily: FONT_DISPLAY, fontSize: T.lg[0] }}>Your cart</span>
          <button onClick={onClose} aria-label="Close cart" style={{ background: 'none', border: 'none', color: c.white, fontSize: T.h3[0], cursor: 'pointer' }}>×</button>
        </header>

        <div style={{ background: c.sky, borderBottom: '1px solid rgba(32,27,93,.10)', padding: '10px 20px', fontSize: T.xs[0], fontWeight: 600, color: c.navy }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Ico name="truck" size={18} />Free shipping on every order, always included</span>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
          {/* Gratis cadeaus bovenaan, als toegevoegde waarde (geen upsell):
              vulling per kussen, één oogmasker per bestelling. */}
          {gifts.length > 0 && (() => {
            const rows = gifts.filter(g => pillowCount >= (g.minPillows || 1)).map(g => { const n = g.perPillow ? pillowCount : 1; return { ...g, n, worth: (isCA ? g.value.cad : g.value.usd) * n }; });
            const worth = rows.reduce((sum, g) => sum + g.worth, 0);
            return (
              <section aria-label="Free gifts included" style={{ background: c.navy, color: c.white, borderRadius: R.lg, padding: '18px 18px 14px', marginBottom: 16, position: 'relative', overflow: 'hidden' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: FONT_DISPLAY, fontSize: T.lg[0], lineHeight: 1.1 }}>Free gifts included</span>
                  <span style={{ background: c.amber, color: c.navy, borderRadius: 14, padding: '5px 10px', fontSize: T.xs[0], fontWeight: 700, whiteSpace: 'nowrap' }}>Worth {formatPrice(worth, symbol)}</span>
                </div>
                <div style={{ fontSize: T.xs[0], color: c.lilac, marginTop: 4, marginBottom: 10 }}>Added to your order at checkout, at no cost.</div>
                {rows.map(g => (
                  <div key={g.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderTop: '1px solid rgba(255,255,255,.12)', fontSize: T.sm[0] }}>
                    <span style={{ width: 44, height: 44, borderRadius: 12, background: c.sky, color: c.navy, display: 'grid', placeItems: 'center', flexShrink: 0, overflow: 'hidden' }}>{g.img ? <img src={g.img} width="44" height="44" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Ico name={g.icon} size={20} />}</span>
                    <span style={{ flex: 1, minWidth: 0, fontWeight: 600 }}>{g.n > 1 ? `${g.n} × ${g.name}` : g.name}</span>
                    <s style={{ color: c.lilac, fontSize: T.xs[0] }}>{formatPrice(g.worth, symbol)}</s>
                    <b style={{ background: c.amber, color: c.navy, fontFamily: FONT_DISPLAY, fontWeight: 400, fontSize: 20, lineHeight: 1, letterSpacing: '.02em', padding: '8px 12px', borderRadius: 14, transform: 'rotate(-3deg)', boxShadow: '0 4px 10px rgba(0,0,0,.25)' }}>FREE</b>
                  </div>
                ))}
              </section>
            );
          })()}

          {lines.length === 0 ? (
            <EmptyCart onClose={onClose} symbol={symbol} isCA={isCA} />
          ) : lines.map(l => (
            <div key={l.key} style={{ display: 'flex', gap: 12, background: c.white, borderRadius: R.sm, padding: 16, marginBottom: 12, boxShadow: SH.card }}>
              <img src={l.image} {...dim(l.image)} {...rs(l.image, '74px')} loading="lazy" decoding="async" alt="" style={{ width: 74, height: 74, objectFit: l.imgFit, borderRadius: R.sm, background: c.sky }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: FONT_SUB, fontSize: T.sm[0], fontWeight: 600, marginBottom: 2 }}>{l.name}</div>
                <div style={{ fontSize: T.xs[0], color: c.grayD, marginBottom: 6 }}>{l.sub}</div>
                <div style={{ fontSize: T.sm[0], fontWeight: 700 }}>{formatPrice(l.unit, symbol)} {l.compare && <s style={{ fontWeight: 400, color: c.gray, fontSize: T.xs[0] }}>{formatPrice(l.compare, symbol)}</s>}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 6 }}>
                  <button onClick={l.dec} aria-label="Decrease quantity" style={{ width: 32, height: 32, color: c.navy, background: 'none', border: `1px solid ${c.navy}22`, borderRadius: R.sm, cursor: 'pointer' }}>−</button>
                  <span style={{ minWidth: 22, textAlign: 'center', fontSize: T.sm[0] }}>{l.qty}</span>
                  <button onClick={l.inc} aria-label="Increase quantity" style={{ width: 32, height: 32, color: c.navy, background: 'none', border: `1px solid ${c.navy}22`, borderRadius: R.sm, cursor: 'pointer' }}>+</button>
                </div>
              </div>
              <button onClick={l.del} aria-label="Remove" style={{ background: 'none', border: 'none', cursor: 'pointer', color: c.gray, alignSelf: 'flex-start', display: 'flex', padding: 4 }}><Ico name="x" size={18} /></button>
            </div>
          ))}

          {/* Upsell 1+1 -> 2+2 (alleen bij louter 1+1-bundels) */}
          {onlyOnePlusOne && (
            <div style={{ background: c.sky, borderRadius: R.sm, padding: 16, marginTop: 4 }}>
              <div style={{ fontSize: T.sm[0], fontWeight: 700, marginBottom: 4 }}>Make it 4 pillows for less per pillow</div>
              <div style={{ fontSize: T.xs[0], lineHeight: LH.body, color: c.grayD, marginBottom: 12 }}>Buy 2, Get 2 Free brings the price down to {isCA ? 'CA$65.00' : '$47.50'} per pillow.</div>
              <button onClick={() => { CartContext.remove('1p1'); CartContext.add('2p2', 1); }} style={BTN_SM}>Upgrade to 4 pillows</button>
            </div>
          )}

          {/* Cross-sell: bijbehorende deken / lakens */}
          {lines.length > 0 && recs.length > 0 && (
            <div style={{ marginTop: 8 }}>
              <div style={{ fontSize: T.sm[0], fontWeight: 600, color: c.navy, margin: '16px 2px 8px', fontFamily: FONT_SUB }}>Complete your bed</div>
              {recs.map(r => {
                const rp = getPrice(r, isCA);
                return (
                  <Link key={r.id} to={`/product/${r.id}`} onClick={onClose} className="card-hover" style={{ display: 'flex', gap: 12, alignItems: 'center', background: c.white, borderRadius: R.sm, padding: '12px 16px', marginBottom: 8, textDecoration: 'none', boxShadow: SH.card }}>
                    <img src={r.images[0]} {...dim(r.images[0])} {...rs(r.images[0], '48px')} loading="lazy" decoding="async" alt="" style={{ width: 48, height: 48, objectFit: 'contain', borderRadius: R.sm, background: c.sky, flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: FONT_SUB, fontSize: T.sm[0], fontWeight: 600, color: c.navy, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.name}</div>
                      <div style={{ fontSize: T.xs[0], color: c.grayD }}>From {formatPrice(rp, symbol)}</div>
                    </div>
                    <span style={{ fontSize: T.xs[0], fontWeight: 600, color: c.navy, flexShrink: 0, textDecoration: 'underline', textUnderlineOffset: 4 }}>View</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {lines.length > 0 && (
          <footer style={{ padding: 20, background: c.white, borderTop: `1px solid ${c.navy}14` }}>
            {savings > 0 && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: T.sm[0], color: c.grayD }}>Value</span>
                  <span style={{ fontSize: T.sm[0], color: c.gray, textDecoration: 'line-through' }}>{formatPrice(compareTotal, symbol)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: T.sm[0], color: c.purple, fontWeight: 600 }}>{onlyPillows && pillowCount > 0 ? `Your savings (${pillowCount} pillows)` : 'Your savings'}</span>
                  <span style={{ fontSize: T.sm[0], fontWeight: 700, color: c.purple }}>−{formatPrice(savings, symbol)}</span>
                </div>
              </>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: T.sm[0], fontWeight: 700 }}>Total</span>
              <span style={{ fontSize: T.lg[0], fontWeight: 700 }}>{formatPrice(total, symbol)}</span>
            </div>
            <p style={{ fontSize: T.xs[0], color: c.gray, marginBottom: 16 }}>Free shipping included. Taxes calculated at checkout.</p>
            <button onClick={handleCheckout} style={{ ...BTN, width: '100%', height: 58, fontSize: 17 }}>Checkout</button>
          </footer>
        )}
      </aside>
    </div>
  );
}

// Lege mand: niet leeg laten, maar meteen de deal en een paar populaire
// producten tonen. De deal (1+1) kan direct in de mand.
const EMPTY_PICKS = ['signature-sleep-mask', 'cooling-comforter', 'cooling-weighted-blanket'];
function EmptyCart({ onClose, symbol, isCA }) {
  const deal = bundleById('1p1');
  const img = '/images/gallery-hero.webp';
  const price = getPrice(deal, isCA);
  const compare = isCA ? deal.compareAt.cad : deal.compareAt.usd;
  const picks = EMPTY_PICKS.map(productById).filter(Boolean);
  return (
    <div>
      <p style={{ fontSize: T.sm[0], color: c.grayD, margin: '4px 2px 14px' }}>Your cart is empty. Start with our best deal:</p>
      <div style={{ background: c.white, borderRadius: R.lg, overflow: 'hidden', boxShadow: SH.card }}>
        <Link to="/product/signature-cold-pillow?bundle=1p1" onClick={onClose} style={{ display: 'block', position: 'relative', background: c.sky }}>
          <img src={img} {...dim(img)} {...rs(img, '380px')} loading="lazy" decoding="async" alt="Signature Cold Pillow, cool-touch side and soft bamboo side" style={{ display: 'block', width: '100%', height: 190, objectFit: 'cover' }} />
          <span style={{ position: 'absolute', top: 12, right: 12, transform: 'rotate(-3deg)', background: c.amber, color: c.navy, fontFamily: FONT_DISPLAY, fontSize: 15, lineHeight: 1, padding: '8px 12px', borderRadius: 14, boxShadow: '0 4px 10px rgba(20,16,64,.18)' }}>Buy 1, get 1 free</span>
        </Link>
        <div style={{ padding: 16 }}>
          <div style={{ fontFamily: FONT_SUB, fontWeight: 600, fontSize: 16, color: c.navy }}>Signature Cold Pillow, 2 pillows</div>
          <div style={{ fontSize: T.xs[0], color: c.grayD, margin: '4px 0 10px', lineHeight: LH.body }}>Flip to cool, adjust to fit. Free extra filling and a sleep mask included.</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <span style={{ fontSize: T.sm[0], fontWeight: 700 }}>{formatPrice(price, symbol)} <s style={{ fontWeight: 400, color: c.gray, fontSize: T.xs[0] }}>{formatPrice(compare, symbol)}</s></span>
            <button type="button" onClick={() => CartContext.add('1p1', 1)} style={BTN_SM}>Add to cart</button>
          </div>
        </div>
      </div>

      <div style={{ fontSize: T.sm[0], fontWeight: 600, color: c.navy, margin: '20px 2px 8px', fontFamily: FONT_SUB }}>Popular picks</div>
      {picks.map(p => (
        <Link key={p.id} to={`/product/${p.id}`} onClick={onClose} className="card-hover" style={{ display: 'flex', gap: 12, alignItems: 'center', background: c.white, borderRadius: R.sm, padding: '12px 16px', marginBottom: 8, textDecoration: 'none', boxShadow: SH.card }}>
          <img src={p.images[0]} {...dim(p.images[0])} {...rs(p.images[0], '48px')} loading="lazy" decoding="async" alt="" style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: R.sm, background: c.sky, flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: FONT_SUB, fontSize: T.sm[0], fontWeight: 600, color: c.navy, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</div>
            <div style={{ fontSize: T.xs[0], color: c.grayD }}>{p.sizes.length > 1 ? 'From ' : ''}{formatPrice(getPrice(p, isCA), symbol)}</div>
          </div>
          <span style={{ fontSize: T.xs[0], fontWeight: 600, color: c.navy, flexShrink: 0, textDecoration: 'underline', textUnderlineOffset: 4 }}>View</span>
        </Link>
      ))}
    </div>
  );
}
