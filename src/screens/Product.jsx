import { css, money } from '../lib';
import { useStore } from '../store';
import { PRODUCTS } from '../data';
import ImgSlot from '../components/ImgSlot';
import ProductCard from '../components/ProductCard';

export default function Product() {
  const { en, go, activeId, qty, setQty, addToCart, isMember, getPass } = useStore();
  const ap = PRODUCTS.find((p) => p.id === activeId) || PRODUCTS[0];
  const active = en(ap);
  const unit = isMember ? ap.price * 0.85 : ap.price;
  const related = PRODUCTS.filter((p) => p.animal === ap.animal && p.id !== ap.id).slice(0, 3).map(en);

  return (
    <main style={css('max-width:1280px;margin:0 auto;padding:38px 32px 76px')}>
      <div style={css('font:600 13px Poppins,sans-serif;color:#9AA0BF;margin-bottom:20px')}><span onClick={() => go('home')} style={css('cursor:pointer')}>Home</span> / <span onClick={() => go('listing')} style={css('cursor:pointer')}>Shop</span> / {active.name}</div>
      <div style={css('display:grid;grid-template-columns:1fr 1fr;gap:52px;align-items:start')}>
        <div>
          <div style={css('position:relative;aspect-ratio:1/1;border-radius:22px;overflow:hidden;background:#F7F8FC')}>
            <ImgSlot label={active.slotHint} src={active.img} />
            {active.onSale && <div style={css('position:absolute;top:16px;left:16px;background:#FFC93C;color:#22264B;font:800 13px Poppins,sans-serif;padding:6px 13px;border-radius:999px')}>-{active.savePct}%</div>}
          </div>
          <div style={css('display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:12px')}>
            {[1, 2, 3, 4].map((n) => <div key={n} style={css('position:relative;aspect-ratio:1/1;border-radius:14px;overflow:hidden;background:#F7F8FC')}><ImgSlot label="alt view" /></div>)}
          </div>
        </div>
        <div>
          <div style={css('font:800 12px Poppins,sans-serif;letter-spacing:.11em;text-transform:uppercase;color:#9AA0BF')}>{active.animalLabel} · {active.typeLabel}</div>
          <h1 style={css("margin:10px 0 12px;font:800 40px 'Fredoka',sans-serif;line-height:1.08;color:#22264B")}>{active.name}</h1>
          <div style={css('display:flex;align-items:center;gap:8px;margin-bottom:18px')}><span style={css('color:#FFB43A;letter-spacing:2px')}>{active.starStr}</span><span style={css('color:#5A5F7D;font:600 14px Poppins,sans-serif')}>{active.ratingStr} · {active.reviews} reviews</span></div>
          <div style={css('display:flex;align-items:baseline;gap:12px;margin-bottom:20px')}>
            <span style={css("font:800 36px 'Fredoka',sans-serif;color:#22264B")}>{money(unit)}</span>
            {active.onSale && <span style={css('font:600 18px Poppins,sans-serif;color:#9AA0BF;text-decoration:line-through')}>{active.oldStr}</span>}
          </div>
          <p style={css('margin:0 0 24px;font:600 16px Poppins,sans-serif;line-height:1.65;color:#5A5F7D')}>{active.blurb}</p>

          {isMember ? (
            <div style={css('display:flex;align-items:center;gap:10px;background:#FFF9E8;border:1.5px solid #FFC93C;border-radius:14px;padding:12px 16px;margin-bottom:20px;font:700 14px Poppins,sans-serif;color:#22264B')}>💛 Pass member price applied — 15% off</div>
          ) : (
            <div onClick={getPass} style={css('display:flex;align-items:center;justify-content:space-between;gap:10px;background:#F7F8FC;border:1.5px dashed #D5D9EA;border-radius:14px;padding:12px 16px;margin-bottom:20px;cursor:pointer')}>
              <span style={css('font:700 14px Poppins,sans-serif;color:#22264B')}>💛 Get the HappyPaws Pass — pay {money(ap.price * 0.85)} instead of {money(ap.price)}</span>
              <span style={css('font:800 13px Poppins,sans-serif;color:#F5B800;white-space:nowrap')}>Add Pass →</span>
            </div>
          )}

          <div style={css('display:flex;gap:14px;align-items:center;margin-bottom:16px')}>
            <div style={css('display:flex;align-items:center;border:2px solid #ECEEF6;border-radius:999px;overflow:hidden')}>
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} style={css('width:44px;height:48px;border:none;background:#fff;font-size:22px;cursor:pointer;color:#22264B')}>−</button>
              <span style={css('width:44px;text-align:center;font:800 16px Poppins,sans-serif')}>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} style={css('width:44px;height:48px;border:none;background:#fff;font-size:20px;cursor:pointer;color:#22264B')}>+</button>
            </div>
            <button className="hp-cta" onClick={() => addToCart(ap.id, qty)} style={css('flex:1;background:#FFC93C;color:#22264B;border:none;height:54px;border-radius:999px;font:800 16px Poppins,sans-serif;cursor:pointer;transition:background .2s')}>Add to cart · {money(unit * qty)}</button>
          </div>

          <div style={css('display:flex;gap:20px;flex-wrap:wrap;padding-top:18px;border-top:1px solid #ECEEF6;color:#5A5F7D;font:600 13px Poppins,sans-serif')}>
            <span>✓ Free shipping over {money(49)}</span>
            <span>✓ Vet-approved recipe</span>
            <span>✓ 30-day happiness guarantee</span>
          </div>
        </div>
      </div>

      <div style={css('display:grid;grid-template-columns:1.3fr 1fr;gap:52px;margin-top:64px;align-items:start')}>
        <div>
          <h2 style={css("margin:0 0 16px;font:800 28px 'Fredoka',sans-serif;color:#22264B")}>Why they'll love it</h2>
          <p style={css('margin:0 0 22px;font:600 16px Poppins,sans-serif;line-height:1.7;color:#5A5F7D')}>{active.blurb} Every batch is slow-cooked in small kitchens, with real named proteins as the first ingredient — no artificial colors, flavors or fillers.</p>
          <div style={css('font:800 13px Poppins,sans-serif;letter-spacing:.06em;text-transform:uppercase;margin-bottom:12px')}>Key ingredients</div>
          <div style={css('display:flex;flex-wrap:wrap;gap:9px')}>
            {active.ingredients.map((ing, i) => <span key={i} style={css('background:#F7F8FC;border:1.5px solid #ECEEF6;padding:8px 16px;border-radius:999px;font:700 13px Poppins,sans-serif;color:#5A5F7D')}>{ing}</span>)}
          </div>
        </div>
        <div style={css('background:#F7F8FC;border-radius:20px;padding:26px')}>
          <div style={css('display:flex;align-items:center;justify-content:space-between;margin-bottom:18px')}>
            <h2 style={css("margin:0;font:800 24px 'Fredoka',sans-serif;color:#22264B")}>Reviews</h2>
            <div style={css('text-align:right')}><div style={css("font:800 26px 'Fredoka',sans-serif")}>{active.ratingStr}</div><div style={css('color:#FFB43A;font-size:13px')}>{active.starStr}</div></div>
          </div>
          <div style={css('display:flex;flex-direction:column;gap:16px')}>
            {active.reviewsList.map((rv, i) => (
              <div key={i} style={css('border-top:1.5px solid #ECEEF6;padding-top:16px')}>
                <div style={css('display:flex;justify-content:space-between;align-items:center;margin-bottom:5px')}><span style={css('font:800 14px Poppins,sans-serif')}>{rv.a}</span><span style={css('color:#FFB43A;font-size:12px;letter-spacing:1px')}>{rv.stars}</span></div>
                <p style={css('margin:0;font:600 14px Poppins,sans-serif;line-height:1.55;color:#5A5F7D')}>{rv.t}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={css('margin-top:64px')}>
        <h2 style={css("margin:0 0 24px;font:800 32px 'Fredoka',sans-serif;color:#22264B")}>You might also like</h2>
        <div style={css('display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px')}>
          {related.map((item) => <ProductCard key={item.id} item={item} />)}
        </div>
      </div>
    </main>
  );
}
