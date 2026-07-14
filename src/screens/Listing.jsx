import { css } from '../lib';
import { useStore } from '../store';
import { PRODUCTS } from '../data';
import ProductCard from '../components/ProductCard';

const animals = [['all', 'All pets'], ['dog', 'Dogs'], ['cat', 'Cats'], ['small', 'Small pets']];
const types = [['all', 'All types'], ['dry', 'Dry food'], ['wet', 'Wet food'], ['treats', 'Treats'], ['hay', 'Hay & forage']];

export default function Listing() {
  const { en, go, animal, setAnimal, ptype, setPtype, onlySale, setOnlySale, sort, setSort } = useStore();
  const chip = (on) => ({ border: on ? '#FFC93C' : '#ECEEF6', bg: on ? '#FFF4D6' : '#fff' });

  let list = PRODUCTS.slice();
  if (animal !== 'all') list = list.filter((p) => p.animal === animal);
  if (ptype !== 'all') list = list.filter((p) => p.type === ptype);
  if (onlySale) list = list.filter((p) => p.oldPrice);
  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
  const filtered = list.map(en);

  return (
    <main style={css('max-width:1280px;margin:0 auto;padding:38px 32px 76px')}>
      <div style={css('font:600 13px Poppins,sans-serif;color:#9AA0BF;margin-bottom:14px')}><span onClick={() => go('home')} style={css('cursor:pointer')}>Home</span> / Shop</div>
      <h1 style={css("margin:0 0 6px;font:800 46px 'Fredoka',sans-serif;color:#22264B")}>Shop all food</h1>
      <p style={css('margin:0 0 30px;color:#5A5F7D;font:600 16px Poppins,sans-serif')}>{filtered.length} products — wholesome nutrition for every companion.</p>
      <div style={css('display:grid;grid-template-columns:264px 1fr;gap:36px;align-items:start')}>
        <aside style={css('position:sticky;top:118px;background:#F7F8FC;border-radius:20px;padding:24px')}>
          <div style={css('font:800 14px Poppins,sans-serif;letter-spacing:.06em;text-transform:uppercase;margin-bottom:14px')}>Pet</div>
          <div style={css('display:flex;flex-direction:column;gap:8px;margin-bottom:24px')}>
            {animals.map((a) => { const c = chip(animal === a[0]); return (
              <button key={a[0]} onClick={() => setAnimal(a[0])} style={{ ...css('text-align:left;color:#22264B;padding:11px 15px;border-radius:12px;font:700 14px Poppins,sans-serif;cursor:pointer'), border: `1.5px solid ${c.border}`, background: c.bg }}>{a[1]}</button>
            ); })}
          </div>
          <div style={css('font:800 14px Poppins,sans-serif;letter-spacing:.06em;text-transform:uppercase;margin-bottom:14px')}>Type</div>
          <div style={css('display:flex;flex-direction:column;gap:8px;margin-bottom:24px')}>
            {types.map((t) => { const c = chip(ptype === t[0]); return (
              <button key={t[0]} onClick={() => setPtype(t[0])} style={{ ...css('text-align:left;color:#22264B;padding:11px 15px;border-radius:12px;font:700 14px Poppins,sans-serif;cursor:pointer'), border: `1.5px solid ${c.border}`, background: c.bg }}>{t[1]}</button>
            ); })}
          </div>
          <div onClick={() => setOnlySale((v) => !v)} style={css('display:flex;align-items:center;gap:10px;cursor:pointer;padding:12px 15px;background:#fff;border:1.5px solid #ECEEF6;border-radius:12px')}>
            <span style={{ ...css('width:20px;height:20px;border-radius:6px;border:1.5px solid #D5D9EA;display:flex;align-items:center;justify-content:center;color:#22264B;font-size:13px;font-weight:900'), background: onlySale ? '#FFC93C' : '#fff' }}>{onlySale ? '✓' : ''}</span>
            <span style={css('font:700 14px Poppins,sans-serif')}>On sale only</span>
          </div>
        </aside>
        <div>
          <div style={css('display:flex;justify-content:space-between;align-items:center;margin-bottom:20px')}>
            <span style={css('color:#9AA0BF;font:600 14px Poppins,sans-serif')}>Showing {filtered.length} results</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} style={css('border:1.5px solid #ECEEF6;background:#fff;border-radius:12px;padding:11px 16px;font:700 14px Poppins,sans-serif;color:#22264B;cursor:pointer')}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top rated</option>
            </select>
          </div>
          <div style={css('display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px')}>
            {filtered.map((item) => <ProductCard key={item.id} item={item} />)}
          </div>
          {filtered.length === 0 && (
            <div style={css('text-align:center;padding:70px 20px;color:#9AA0BF;font:600 15px Poppins,sans-serif')}>No products match those filters. <span onClick={() => { setAnimal('all'); setPtype('all'); setOnlySale(false); }} style={css('color:#F5B800;cursor:pointer;font-weight:800')}>Clear filters</span></div>
          )}
        </div>
      </div>
    </main>
  );
}
