import { css } from '../lib';
import { useStore } from '../store';

export default function Footer() {
  const { go, goShopFor } = useStore();
  return (
    <footer style={css('background:#22264B;color:#fff;margin-top:auto')}>
      <div style={css('max-width:1280px;margin:0 auto;padding:60px 32px 30px')}>
        <div style={css('display:grid;grid-template-columns:1.4fr 1fr 1fr 1.4fr;gap:40px;padding-bottom:40px;border-bottom:1px solid rgba(255,255,255,.12)')}>
          <div>
            <div style={css('display:flex;align-items:center;gap:8px;margin-bottom:14px')}><span style={css('font-size:26px')}>🐶</span><span style={css("font:800 26px 'Fredoka',sans-serif")}>HappyPaws</span></div>
            <p style={css('margin:0;font:600 14px Poppins,sans-serif;line-height:1.65;color:#B9BDD6')}>Wholesome, vet-formulated food for the pets who make life better.</p>
          </div>
          <div>
            <div style={css('font:800 15px Poppins,sans-serif;margin-bottom:14px;color:#FFC93C')}>Shop</div>
            <div style={css('display:flex;flex-direction:column;gap:9px;font:600 14px Poppins,sans-serif;color:#B9BDD6')}>
              <span onClick={() => goShopFor('dog')} style={css('cursor:pointer')}>Dog food</span>
              <span onClick={() => goShopFor('cat')} style={css('cursor:pointer')}>Cat food</span>
              <span onClick={() => goShopFor('small')} style={css('cursor:pointer')}>Small pets</span>
              <span onClick={() => go('listing')} style={css('cursor:pointer')}>All products</span>
            </div>
          </div>
          <div>
            <div style={css('font:800 15px Poppins,sans-serif;margin-bottom:14px;color:#FFC93C')}>Company</div>
            <div style={css('display:flex;flex-direction:column;gap:9px;font:600 14px Poppins,sans-serif;color:#B9BDD6')}>
              <span onClick={() => go('about')} style={css('cursor:pointer')}>About us</span>
              <span onClick={() => go('blog')} style={css('cursor:pointer')}>Blog</span>
              <span onClick={() => go('account')} style={css('cursor:pointer')}>My account</span>
              <span onClick={() => go('cart')} style={css('cursor:pointer')}>Cart</span>
            </div>
          </div>
          <div>
            <div style={css('font:800 15px Poppins,sans-serif;margin-bottom:14px;color:#FFC93C')}>Get 10% off your first order</div>
            <div style={css('position:relative')}>
              <input placeholder="Your email address" style={css('width:100%;border:none;background:rgba(255,255,255,.1);border-radius:999px;padding:15px 120px 15px 20px;font:600 14px Poppins,sans-serif;outline:none;color:#fff')} />
              <button style={css('position:absolute;right:5px;top:5px;background:#FFC93C;color:#22264B;border:none;padding:10px 20px;border-radius:999px;font:800 13px Poppins,sans-serif;cursor:pointer')}>Subscribe</button>
            </div>
          </div>
        </div>
        <div style={css('display:flex;justify-content:space-between;align-items:center;padding-top:24px;font:600 13px Poppins,sans-serif;color:#9FA4C4')}>
          <span>© 2026 HappyPaws. All rights reserved.</span>
          <span>Privacy · Terms · Shipping &amp; Returns</span>
        </div>
      </div>
    </footer>
  );
}
