import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { c, BTN, rv, FONT_DISPLAY, T, LH, SP, W } from '../theme';
import { useCurrency, formatPrice, getPrice } from '../currency.jsx';
import { productById } from '../data';
import { CartContext } from '../components/Cart';
import { buyNowProduct, isProductPurchasable } from '../shopify';
import { trackAddToCart, trackViewContent } from '../track';
import StickyBuyBar from '../components/StickyBuyBar';
import { TrustAccordion, ShippingCountdown } from '../components/Blocks';
import { NightBand } from '../components/Sky';
import { FAQSection } from '../components/Sections';
import { useReviews, Crumbs, Gallery, GalleryReview, BuyTrust, SpecList, ExplainAccordion, SplitImages, HotSleeperStats, CompleteYourBed } from '../components/product/ProductSections';
import { ReviewCarouselBand, useHasReviews } from '../components/ReviewWall';
import { VARIANT_SPLIT, VARIANT_STATS, variantAccordion } from '../data/product-content.js';

// Productpagina voor de variantproducten (maat + kleur). Zelfde bouwstenen en
// wolk-achtergronden als de kussenpagina, gevoed uit products[] in data.js.
export default function ProductVariable({ onCartOpen }) {
  const { symbol, isCA } = useCurrency();
  const { id } = useParams();
  const product = productById(id);

  const [size, setSize] = useState(product ? product.sizes[0] : null);
  const [color, setColor] = useState(product ? product.colors[0] : null);
  const buyRef = useRef(null);
  const rvw = useReviews();
  const hasTextReviews = useHasReviews();

  useEffect(() => {
    if (product) trackViewContent({ content_type: 'product', content_name: product.id });
  }, [product && product.id]);

  if (!product) {
    return (
      <section className="r-pad" style={{ maxWidth: W.narrow, margin: '0 auto', ...rv('pad', ...SP.section), textAlign: 'center' }}>
        <h1 className="r-fs" style={{ fontFamily: FONT_DISPLAY, ...rv('fs', ...T.h1), lineHeight: LH.head, color: c.navy, marginBottom: 24 }}>Product not found</h1>
        <Link to="/shop" style={BTN}>Back to shop</Link>
      </section>
    );
  }

  const price = getPrice(product, isCA);
  const compare = product.compareAt ? (isCA ? product.compareAt.cad : product.compareAt.usd) : null;
  const purchasable = isProductPurchasable(product.id, size, color);
  const hasColors = product.colors.length > 1;
  const split = VARIANT_SPLIT[product.id] || product.images.slice(1, 3).map((image) => ({ image, caption: product.tagline, fit: 'cover' }));
  const oneSize = product.sizes.length === 1;
  // Galerij: de eerste foto volgt de gekozen kleur (als het product die per kleur heeft).
  const gallery = product.images.map((src, i) => ({
    src: i === 0 && product.heroByColor ? (product.heroByColor[color] || src) : src,
    alt: (product.alts && product.alts[i]) || `${product.name}, photo ${i + 1}`,
  }));

  const addToCart = () => {
    if (!purchasable) return;
    trackAddToCart({ content_type: 'product', content_name: product.id, contents: [{ size, color, quantity: 1 }] });
    CartContext.addProduct(product.id, size, color, 1);
    onCartOpen && onCartOpen();
  };

  const specs = product.sizeInfo ? [['Dimensions and weight', product.sizeInfo[size]], ...product.specs] : product.specs;

  return (
    <div>
      <div className="sk-wrap">
        <Crumbs name={product.name} />
        <section className="pd-top">
          <div className="pd-sticky">
            <Gallery key={product.id} images={gallery} />
            <GalleryReview rvw={rvw} productName={product.name} />
          </div>

          <div className="pd-buy">
            <h1 className="sk-h1">{product.name}</h1>
            <p className="sk-lead">{product.desc}</p>

            <div className="pd-price">
              <b>{formatPrice(price, symbol)}</b>
              {compare && <s>{formatPrice(compare, symbol)}</s>}
              {compare && <span>Save {formatPrice(compare - price, symbol)}</span>}
            </div>

            {product.freeWith && (
              <p className="pd-freewith">Free with every <Link to="/product/signature-cold-pillow?bundle=1p1">1+1 and 2+2 Signature Cold Pillow bundle</Link>, in Baby Blue.</p>
            )}

            {!oneSize && <div style={{ margin: '24px 0 20px' }}>
              <div className="pd-label">Size: <span>{size}</span></div>
              <div className="pd-chips" role="group" aria-label="Size">
                {product.sizes.map(s => <button key={s} type="button" className="pd-chip" aria-pressed={s === size} onClick={() => setSize(s)}>{s}</button>)}
              </div>
              {product.sizeInfo && <div style={{ fontSize: 15, color: 'var(--ink-2)', marginTop: 12 }}>{product.sizeInfo[size]}</div>}
            </div>}

            {hasColors && (
              <div style={{ margin: oneSize ? '24px 0' : '0 0 24px' }}>
                <div className="pd-label">Colour: <span>{color}</span></div>
                <div className="pd-chips" role="group" aria-label="Colour" style={{ gap: 12 }}>
                  {product.colors.map((col, i) => (
                    <button key={col} type="button" className="pd-swatch" aria-pressed={col === color} aria-label={col} title={col} onClick={() => setColor(col)} style={{ background: product.colorHex[i] || c.gray }} />
                  ))}
                </div>
              </div>
            )}

            <div ref={buyRef} className="pd-cta">
              <button type="button" className="sk-btn" onClick={addToCart} disabled={!purchasable}>{purchasable ? 'Add to cart' : 'Coming soon'}</button>
              <button type="button" className="sk-btn is-line" onClick={() => buyNowProduct(product.id, size, color)} disabled={!purchasable}>Buy now</button>
            </div>
            <ShippingCountdown />
            <BuyTrust />
            <TrustAccordion specs={<SpecList specs={specs} />} />
          </div>
        </section>
      </div>

      <SplitImages items={split} />

      <ExplainAccordion title={product.tagline.replace(/\.$/, '')} chips={product.highlights} items={variantAccordion(product)} />

      <HotSleeperStats stats={product.stats || VARIANT_STATS} title={product.statsTitle}
        text={product.statsText || "Built for people who sleep warm, in breathable materials that don't trap heat. Try it at home with free shipping and plenty of time to decide."} />

      <NightBand bottom={hasTextReviews ? 'sky' : 'ink'} title="Try it for 100 nights," accent="risk-free"
        text="Free shipping across the US and Canada. Not for you? Send it back for free and get a full refund."
        cta={purchasable ? { label: 'Add to cart', onClick: addToCart } : null} />

      {/* Alleen echte Judge.me-reviews; zonder reviews staat hier niets */}
      <ReviewCarouselBand title={`What sleepers say about the ${product.name}`} />

      <FAQSection items={product.faq || undefined} limit={0} more={false} />

      <CompleteYourBed current={product.id} />

      <StickyBuyBar targetRef={buyRef} name={product.name} price={`${formatPrice(price, symbol)}${oneSize ? '' : `, ${size}`}${hasColors ? `, ${color}` : ''}`} onAdd={addToCart} disabled={!purchasable} label={purchasable ? 'Add to cart' : 'Coming soon'} />
    </div>
  );
}
