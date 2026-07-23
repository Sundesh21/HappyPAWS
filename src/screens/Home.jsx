import { css, money } from '../lib';
import { useStore } from '../store';
import { PRODUCTS, HERO_SLIDES, SUB_PERKS } from '../data';
import ImgSlot from '../components/ImgSlot';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const { en, go, goShopFor, hero, gotoHero, isMember, getPass } = useStore();
  const heroSlide = HERO_SLIDES[hero];
  const featured = [PRODUCTS[0], PRODUCTS[4], PRODUCTS[6], PRODUCTS[2]].map(en);
  const categories = [
    { label: 'Dogs', tint: '#FBE0CD', img: 'uploads/dog-dinner-table.jpg', hint: 'Happy dog photo', onClick: () => goShopFor('dog') },
    { label: 'Cats', tint: '#E9ECF8', img: 'uploads/view-cats-dogs-showing-friendship.jpg', hint: 'Cat photo', onClick: () => goShopFor('cat') },
    { label: 'Small Pets', tint: '#FFF4D6', img: 'uploads/45859.jpg', hint: 'Rabbit / hamster photo', onClick: () => goShopFor('small') }
  ];
  return (
    <main>
      <section style={{ ...css('position:relative;overflow:hidden;transition:background .6s ease'), background: heroSlide.bg }}>
        <div style={css('max-width:1280px;margin:0 auto;padding:0 32px;display:grid;grid-template-columns:0.9fr 1.3fr;gap:36px;align-items:center;min-height:560px')}>
          <div style={css('padding:60px 0')}>
            <div style={css('font:600 20px Poppins,sans-serif;color:#22264B')}>{heroSlide.eyebrow}</div>
            <h1 style={css("margin:14px 0 22px;font:800 64px 'Fredoka',sans-serif;line-height:1.04;letter-spacing:-.01em;color:#22264B")}>{heroSlide.title}</h1>
            <p style={css('margin:0 0 34px;font:600 17px Poppins,sans-serif;line-height:1.65;color:#5A5F7D;max-width:430px')}>{heroSlide.text}</p>
            <button className="hp-cta" onClick={() => go(heroSlide.screen || 'listing')} style={css('background:#FFC93C;color:#22264B;border:none;padding:18px 42px;border-radius:999px;font:800 17px Poppins,sans-serif;cursor:pointer')}>{heroSlide.ctaLabel}</button>
            <div style={css('display:flex;align-items:center;gap:16px;margin-top:70px')}>
              <span onClick={() => gotoHero(hero - 1)} style={css('font-size:20px;color:#22264B;cursor:pointer;user-select:none')}>‹</span>
              {HERO_SLIDES.map((h, i) => (
                <span key={i} onClick={() => gotoHero(i)} style={{ ...css('height:9px;border-radius:999px;cursor:pointer;transition:width .35s cubic-bezier(.22,1,.36,1),background .35s ease'), width: i === hero ? '38px' : '9px', background: i === hero ? '#FFC93C' : '#D9BBA6' }}></span>
              ))}
              <span onClick={() => gotoHero(hero + 1)} style={css('font-size:20px;color:#22264B;cursor:pointer;user-select:none')}>›</span>
            </div>
          </div>
          <div style={css('position:relative;height:520px;align-self:end')}>
            {HERO_SLIDES.map((h, i) => (
              <div key={i} style={{ ...css('position:absolute;inset:0;transition:opacity .55s ease,transform .55s cubic-bezier(.22,1,.36,1)'), opacity: i === hero ? 1 : 0, transform: `translateX(${i === hero ? '0' : (i < hero ? '-24px' : '24px')})`, pointerEvents: i === hero ? 'auto' : 'none' }}>
                <img src={h.img} alt={h.hint} style={css('position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:24px')} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={css('max-width:1280px;margin:0 auto;padding:76px 32px 20px')}>
        <div style={css('text-align:center;margin-bottom:38px')}>
          <div style={css('font:600 17px Poppins,sans-serif;color:#F5B800')}>Shop by pet</div>
          <h2 style={css("margin:8px 0 0;font:800 42px 'Fredoka',sans-serif;color:#22264B")}>Who are we feeding today?</h2>
        </div>
        <div style={css('display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px')}>
          {categories.map((c, i) => (
            <div key={i} className="hp-cat" onClick={c.onClick} style={{ ...css('position:relative;border-radius:22px;overflow:hidden;cursor:pointer;aspect-ratio:4/3'), background: c.tint }}>
              <img src={c.img} alt={c.hint} style={css('position:absolute;inset:0;width:100%;height:100%;object-fit:cover')} />
              <div style={css('position:absolute;inset:0;background:linear-gradient(180deg,rgba(34,38,75,0) 45%,rgba(34,38,75,.6));pointer-events:none')}></div>
              <div style={css('position:absolute;left:24px;bottom:20px;color:#fff;pointer-events:none')}>
                <div style={css("font:800 27px 'Fredoka',sans-serif")}>{c.label}</div>
                <div style={css('font:700 14px Poppins,sans-serif;color:#FFC93C')}>Shop now →</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={css('max-width:1280px;margin:0 auto;padding:60px 32px')}>
        <div style={css('display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:30px')}>
          <div>
            <div style={css('font:600 17px Poppins,sans-serif;color:#F5B800')}>Best sellers</div>
            <h2 style={css("margin:8px 0 0;font:800 42px 'Fredoka',sans-serif;color:#22264B")}>Loved by pets &amp; parents</h2>
          </div>
          <button className="hp-viewall" onClick={() => go('listing')} style={css('background:#fff;border:2px solid #ECEEF6;color:#22264B;padding:13px 28px;border-radius:999px;font:800 15px Poppins,sans-serif;cursor:pointer')}>View all</button>
        </div>
        <div style={css('display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px')}>
          {featured.map((item) => <ProductCard key={item.id} item={item} />)}
        </div>
      </section>

      <section style={css('max-width:1280px;margin:0 auto;padding:10px 32px 60px;display:grid;grid-template-columns:1fr 1fr;gap:24px')}>
        <div style={css('position:relative;border-radius:22px;overflow:hidden;background:#E9ECF8;min-height:260px;display:flex;align-items:center')}>
          <div style={css('padding:38px;position:relative;z-index:2;max-width:60%')}>
            <div style={css('font:800 13px Poppins,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#F5B800')}>Limited offer</div>
            <h3 style={css("margin:8px 0 16px;font:800 30px 'Fredoka',sans-serif;color:#22264B;line-height:1.1")}>Up to 30% off dog food</h3>
            <button onClick={() => goShopFor('dog')} style={css('background:#22264B;color:#fff;border:none;padding:13px 26px;border-radius:999px;font:800 14px Poppins,sans-serif;cursor:pointer')}>Shop dogs</button>
          </div>
          <div style={css('position:absolute;right:0;top:0;bottom:0;width:38%')}><ImgSlot label="Dog photo" src="uploads/dog-dinner-table.jpg" /></div>
        </div>
        <div style={css('position:relative;border-radius:22px;overflow:hidden;background:#FBE0CD;min-height:260px;display:flex;align-items:center')}>
          <div style={css('padding:38px;position:relative;z-index:2;max-width:60%')}>
            <div style={css('font:800 13px Poppins,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#D96B3F')}>New in</div>
            <h3 style={css("margin:8px 0 16px;font:800 30px 'Fredoka',sans-serif;color:#22264B;line-height:1.1")}>Wet food cats crave</h3>
            <button onClick={() => goShopFor('cat')} style={css('background:#22264B;color:#fff;border:none;padding:13px 26px;border-radius:999px;font:800 14px Poppins,sans-serif;cursor:pointer')}>Shop cats</button>
          </div>
          <div style={css('position:absolute;right:0;top:0;bottom:0;width:38%')}><ImgSlot label="Cat photo" src="uploads/view-cats-dogs-showing-friendship.jpg" /></div>
        </div>
      </section>

      <section style={css('max-width:1280px;margin:0 auto;padding:0 32px 76px')}>
        <div style={css('background:#22264B;border-radius:26px;padding:54px 58px;display:grid;grid-template-columns:1.3fr 1fr;gap:40px;align-items:center;color:#fff')}>
          <div>
            <div style={css('font:800 13px Poppins,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#FFC93C')}>The HappyPaws Pass</div>
            <h2 style={css("margin:12px 0 14px;font:800 38px 'Fredoka',sans-serif;line-height:1.1")}>Get the Pass, save 15% on everything</h2>
            <p style={css('margin:0 0 28px;font:600 16px Poppins,sans-serif;line-height:1.65;color:#B9BDD6;max-width:440px')}>Add the Pass once for {money(19)} and every item in your cart drops 15% — for this order and every future one. Or skip it and shop at regular prices.</p>
            {isMember ? (
              <div style={css('display:inline-block;background:#FFC93C;color:#22264B;padding:16px 32px;border-radius:999px;font:800 15px Poppins,sans-serif')}>💛 You're a Pass member</div>
            ) : (
              <div style={css('display:flex;gap:12px;flex-wrap:wrap')}>
                <button className="hp-cta" onClick={getPass} style={css('background:#FFC93C;color:#22264B;border:none;padding:16px 32px;border-radius:999px;font:800 15px Poppins,sans-serif;cursor:pointer')}>Get the Pass · {money(19)}</button>
                <button onClick={() => go('listing')} style={css('background:transparent;color:#fff;border:2px solid rgba(255,255,255,.35);padding:16px 28px;border-radius:999px;font:800 15px Poppins,sans-serif;cursor:pointer')}>Shop at regular price</button>
              </div>
            )}
          </div>
          <div style={css('display:flex;flex-direction:column;gap:14px')}>
            {SUB_PERKS().map((f, i) => (
              <div key={i} style={css('display:flex;gap:14px;align-items:center;background:rgba(255,255,255,.07);padding:16px 18px;border-radius:16px')}>
                <span style={css('font-size:24px')}>{f[0]}</span>
                <div><div style={css('font:800 15px Poppins,sans-serif')}>{f[1]}</div><div style={css('font:600 13px Poppins,sans-serif;color:#9FA4C4')}>{f[2]}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
