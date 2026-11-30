import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useCurrency, formatPrice, getPrice } from '../currency.jsx';
import { productById, bundleById } from '../data';
import { CartContext } from './Cart';
import { isProductPurchasable } from '../shopify';
import { trackAddToCart } from '../track';
import { Ico } from './Sky';

// Opent de winkelmand vanuit elke plek op de site (App luistert hiernaar).
const openCart = () => { if (typeof window !== 'undefined') window.dispatchEvent(new Event('fns:cart-open')); };

// Quick add onder een productkaart. Bundels en producten met maar één keuze
// gaan direct in de mand; heeft een product maten of kleuren, dan kiest de
// bezoeker die eerst in een klein venster.
export default function QuickAdd({ bundleId, productId, label = 'Add to cart' }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const product = productId ? productById(productId) : null;
  const needsChoice = product && (product.sizes.length > 1 || product.colors.length > 1);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), 1600);
    return () => clearTimeout(t);
  }, [done]);

  const addDirect = () => {
    if (bundleId) {
      trackAddToCart({ content_type: 'product', content_name: 'flipnsleep-pillow', contents: [{ id: bundleId, quantity: 1 }] });
      CartContext.add(bundleId, 1);
    } else if (product) {
      const size = product.sizes[0], color = product.colors[0];
      if (!isProductPurchasable(product.id, size, color)) return;
      trackAddToCart({ content_type: 'product', content_name: product.id, contents: [{ size, color, quantity: 1 }] });
      CartContext.addProduct(product.id, size, color, 1);
    }
    setDone(true);
    openCart();
  };

  if (!bundleId && !product) return null;
  const name = product ? product.name : (bundleById(bundleId) || {}).label;

  return (
    <>
      <button type="button" className={`sk-qa${done ? ' is-done' : ''}`}
        onClick={needsChoice ? () => setOpen(true) : addDirect}
        aria-haspopup={needsChoice ? 'dialog' : undefined}
        aria-label={`${done ? 'Added' : label}: ${name}`}>
        <Ico name={done ? 'check' : 'bag'} size={18} />
        <span aria-live="polite">{done ? 'Added' : label}</span>
      </button>
      {open && <QuickPicker product={product} onClose={() => setOpen(false)} onAdded={() => { setOpen(false); setDone(true); openCart(); }} />}
    </>
  );
}

function QuickPicker({ product, onClose, onAdded }) {
  const { symbol, isCA } = useCurrency();
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const panel = useRef(null);
  const ok = isProductPurchasable(product.id, size, color);
  const img = (product.heroByColor && product.heroByColor[color]) || product.images[0];

  useEffect(() => {
    const prev = document.activeElement;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const first = panel.current && panel.current.querySelector('button[aria-pressed="true"], .sk-qp-add');
    if (first) first.focus();
    const body = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = body;
      if (prev && prev.focus) prev.focus();
    };
  }, [onClose]);

  const add = () => {
    if (!ok) return;
    trackAddToCart({ content_type: 'product', content_name: product.id, contents: [{ size, color, quantity: 1 }] });
    CartContext.addProduct(product.id, size, color, 1);
    onAdded();
  };

  const price = getPrice(product, isCA);
  const compare = product.compareAt ? (isCA ? product.compareAt.cad : product.compareAt.usd) : null;

  return createPortal(
    <div className="sk-qp-bg" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="sk-qp" role="dialog" aria-modal="true" aria-labelledby="sk-qp-title" ref={panel}>
        <button type="button" className="sk-qp-x" onClick={onClose} aria-label="Close"><Ico name="x" size={20} /></button>
        <div className="sk-qp-head">
          <img src={img} width="88" height="88" alt="" />
          <div>
            <b id="sk-qp-title">{product.name}</b>
            <span className="sk-price">{formatPrice(price, symbol)}{compare && <s>{formatPrice(compare, symbol)}</s>}</span>
          </div>
        </div>
        {product.colors.length > 1 && (
          <fieldset className="sk-qp-set">
            <legend>Colour: <strong>{color}</strong></legend>
            <div className="sk-qp-sw">
              {product.colors.map((col, i) => (
                <button key={col} type="button" aria-pressed={col === color} aria-label={col} title={col}
                  style={{ '--sw': (product.colorHex && product.colorHex[i]) || '#ddd' }} onClick={() => setColor(col)} />
              ))}
            </div>
          </fieldset>
        )}
        {product.sizes.length > 1 && (
          <fieldset className="sk-qp-set">
            <legend>Size</legend>
            <div className="sk-qp-sz">
              {product.sizes.map(s => (
                <button key={s} type="button" aria-pressed={s === size} onClick={() => setSize(s)}>{s}</button>
              ))}
            </div>
          </fieldset>
        )}
        <button type="button" className="sk-btn sk-qp-add" onClick={add} disabled={!ok}>
          {ok ? 'Add to cart' : 'Not available in this option'}
        </button>
      </div>
    </div>,
    document.body,
  );
}
