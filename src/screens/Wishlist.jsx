import { css } from '../lib';
import { useStore } from '../store';
import { PRODUCTS } from '../data';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { en, go, wishlist } = useStore();
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id)).map(en);

  return (
    <main style={css('max-width:1280px;margin:0 auto;padding:38px 32px 76px')}>
      <h1 style={css("margin:0 0 6px;font:800 46px 'Fredoka',sans-serif;color:#22264B")}>Your wishlist</h1>
      <p style={css('margin:0 0 30px;color:#5A5F7D;font:600 16px Poppins,sans-serif')}>{items.length} saved {items.length === 1 ? 'item' : 'items'}.</p>
      {items.length === 0 ? (
        <div style={css('text-align:center;padding:80px 20px;background:#F7F8FC;border-radius:24px')}>
          <div style={css('font-size:48px;margin-bottom:14px')}>☆</div>
          <h2 style={css("margin:0 0 8px;font:800 26px 'Fredoka',sans-serif")}>Nothing saved yet</h2>
          <p style={css('margin:0 0 22px;color:#9AA0BF;font:600 15px Poppins,sans-serif')}>Tap the ☆ on any product to save it here for later.</p>
          <button className="hp-cta" onClick={() => go('listing')} style={css('background:#FFC93C;color:#22264B;border:none;padding:16px 34px;border-radius:999px;font:800 15px Poppins,sans-serif;cursor:pointer')}>Browse products</button>
        </div>
      ) : (
        <div style={css('display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px')}>
          {items.map((item) => <ProductCard key={item.id} item={item} />)}
        </div>
      )}
    </main>
  );
}
