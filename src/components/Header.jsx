import { css } from '../lib';
import { useStore } from '../store';

export default function Header() {
  const { screen, go, cartCount, wishCount, theme, toggleTheme, navFontStack, navHoverColor } = useStore();
  const navColor = (k) => (screen === k ? '#F5B800' : '#22264B');
  return (
    <header style={css('position:sticky;top:0;z-index:50;background:#fff;border-bottom:1px solid #F1F2F8')}>
      <div className="hp-head" style={css('max-width:1280px;margin:0 auto;padding:22px 32px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:24px')}>
        <nav style={{ ...css('display:flex;align-items:center;gap:30px;font-weight:700;font-size:16px'), fontFamily: navFontStack, '--nav-hover': navHoverColor }}>
          <span className="hp-nav" onClick={() => go('home')} style={{ color: navColor('home') }}>Home</span>
          <span className="hp-nav" onClick={() => go('listing')} style={{ color: navColor('listing') }}>Collections</span>
          <span className="hp-nav" onClick={() => go('listing')} style={{ color: navColor('listing') }}>Products</span>
          <span className="hp-nav" onClick={() => go('about')} style={{ color: navColor('about') }}>About</span>
          <span className="hp-nav" onClick={() => go('blog')} style={{ color: navColor('blog') }}>Blog</span>
        </nav>
        <div onClick={() => go('home')} style={css('display:flex;align-items:center;gap:9px;cursor:pointer')}>
          <span style={css('font-size:32px;line-height:1')}>🐶</span>
          <span style={css("font:800 32px 'Fredoka',sans-serif;letter-spacing:-.01em;color:#22264B")}>HappyPaws</span>
        </div>
        <div style={css('display:flex;align-items:center;gap:14px;justify-content:flex-end')}>
          <div style={css('position:relative;width:250px')}>
            <input placeholder="Enter Your Keywords" style={css('width:100%;border:none;background:#F1F2F8;border-radius:999px;padding:14px 52px 14px 22px;font:600 14px Poppins,sans-serif;outline:none;color:#22264B')} />
            <div onClick={() => go('listing')} style={css('position:absolute;right:5px;top:5px;width:38px;height:38px;border-radius:50%;background:#22264B;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:15px')}>🔍</div>
          </div>
          <div onClick={toggleTheme} title={theme === 'dark' ? 'Switch to light mode' : 'Switch to night mode'} style={css('width:48px;height:48px;border-radius:50%;background:#F1F2F8;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:19px')}>{theme === 'dark' ? '☀️' : '🌙'}</div>
          <div onClick={() => go('account')} title="Account" style={css('width:48px;height:48px;border-radius:50%;background:#F1F2F8;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:19px')}>👤</div>
          <div onClick={() => go('wishlist')} title="Wishlist" style={css('position:relative;width:48px;height:48px;border-radius:50%;background:#F1F2F8;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:19px')}>{wishCount > 0 ? '★' : '☆'}
            <span style={css('position:absolute;top:-3px;right:-3px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:#FFC93C;color:#22264B;font:800 11px Poppins,sans-serif;display:flex;align-items:center;justify-content:center')}>{wishCount}</span>
          </div>
          <div onClick={() => go('cart')} title="Cart" style={css('position:relative;width:48px;height:48px;border-radius:50%;background:#F1F2F8;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:19px')}>🛍
            <span style={css('position:absolute;top:-3px;right:-3px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:#FFC93C;color:#22264B;font:800 11px Poppins,sans-serif;display:flex;align-items:center;justify-content:center')}>{cartCount}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
