import { css, money } from '../lib';
import { useStore, useCartDetailed } from '../store';

export default function Checkout() {
  const { go, placeOrder, requireLogin } = useStore();
  const { cartDetailed, subtotal, shipping } = useCartDetailed();

  return (
    <main style={css('max-width:1100px;margin:0 auto;padding:38px 32px 80px')}>
      <div style={css('font:600 13px Poppins,sans-serif;color:#9AA0BF;margin-bottom:14px')}><span onClick={() => go('cart')} style={css('cursor:pointer')}>Cart</span> / Checkout</div>
      <h1 style={css("margin:0 0 28px;font:800 44px 'Fredoka',sans-serif;color:#22264B")}>Checkout</h1>
      <div style={css('display:grid;grid-template-columns:1fr 360px;gap:36px;align-items:start')}>
        <div style={css('display:flex;flex-direction:column;gap:26px')}>
          <div style={css('background:#fff;border:1.5px solid #ECEEF6;border-radius:20px;padding:26px')}>
            <h2 style={css("margin:0 0 16px;font:800 20px 'Fredoka',sans-serif")}>1 · Contact</h2>
            <div style={css('display:grid;grid-template-columns:1fr 1fr;gap:12px')}>
              <input placeholder="First name" style={css('border:1.5px solid #ECEEF6;border-radius:12px;padding:13px 16px;font:600 14px Poppins,sans-serif;outline:none')} />
              <input placeholder="Last name" style={css('border:1.5px solid #ECEEF6;border-radius:12px;padding:13px 16px;font:600 14px Poppins,sans-serif;outline:none')} />
              <input placeholder="Email address" style={css('grid-column:1/-1;border:1.5px solid #ECEEF6;border-radius:12px;padding:13px 16px;font:600 14px Poppins,sans-serif;outline:none')} />
            </div>
          </div>
          <div style={css('background:#fff;border:1.5px solid #ECEEF6;border-radius:20px;padding:26px')}>
            <h2 style={css("margin:0 0 16px;font:800 20px 'Fredoka',sans-serif")}>2 · Shipping address</h2>
            <div style={css('display:grid;grid-template-columns:1fr 1fr;gap:12px')}>
              <input placeholder="Street address" style={css('grid-column:1/-1;border:1.5px solid #ECEEF6;border-radius:12px;padding:13px 16px;font:600 14px Poppins,sans-serif;outline:none')} />
              <input placeholder="City" style={css('border:1.5px solid #ECEEF6;border-radius:12px;padding:13px 16px;font:600 14px Poppins,sans-serif;outline:none')} />
              <input placeholder="ZIP / Postal code" style={css('border:1.5px solid #ECEEF6;border-radius:12px;padding:13px 16px;font:600 14px Poppins,sans-serif;outline:none')} />
            </div>
          </div>
          <div style={css('background:#fff;border:1.5px solid #ECEEF6;border-radius:20px;padding:26px')}>
            <h2 style={css("margin:0 0 16px;font:800 20px 'Fredoka',sans-serif")}>3 · Payment</h2>
            <div style={css('display:grid;grid-template-columns:2fr 1fr 1fr;gap:12px')}>
              <input placeholder="Card number" style={css('border:1.5px solid #ECEEF6;border-radius:12px;padding:13px 16px;font:600 14px Poppins,sans-serif;outline:none')} />
              <input placeholder="MM / YY" style={css('border:1.5px solid #ECEEF6;border-radius:12px;padding:13px 16px;font:600 14px Poppins,sans-serif;outline:none')} />
              <input placeholder="CVC" style={css('border:1.5px solid #ECEEF6;border-radius:12px;padding:13px 16px;font:600 14px Poppins,sans-serif;outline:none')} />
            </div>
            <div style={css('font:600 12px Poppins,sans-serif;color:#9AA0BF;margin-top:12px')}>🔒 Demo checkout — no payment is processed.</div>
          </div>
        </div>
        <div style={css('background:#F7F8FC;border-radius:20px;padding:26px;position:sticky;top:118px')}>
          <h2 style={css("margin:0 0 18px;font:800 22px 'Fredoka',sans-serif")}>Your order</h2>
          <div style={css('display:flex;flex-direction:column;gap:12px;margin-bottom:16px')}>
            {cartDetailed.map((ci, i) => (
              <div key={i} style={css('display:flex;justify-content:space-between;gap:10px;font:600 14px Poppins,sans-serif;color:#5A5F7D')}><span>{ci.qty}× {ci.name}</span><span style={css('font-weight:800;color:#22264B')}>{ci.lineStr}</span></div>
            ))}
          </div>
          <div style={css('display:flex;justify-content:space-between;margin-bottom:8px;font:600 14px Poppins,sans-serif;color:#5A5F7D')}><span>Shipping</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
          <div style={css("border-top:1.5px solid #E4E7F2;margin:12px 0;padding-top:12px;display:flex;justify-content:space-between;font:800 22px 'Fredoka',sans-serif")}><span>Total</span><span>{money(subtotal + shipping)}</span></div>
          <div style={css('font:600 12px Poppins,sans-serif;color:#5A5F7D;text-align:center;margin-bottom:10px')}>💛 Earn {Math.round(subtotal)} Paw Points with this order</div>
          <button className="hp-cta" onClick={() => { if (requireLogin('checkout')) placeOrder(Math.round(subtotal)); }} style={css('width:100%;background:#FFC93C;color:#22264B;border:none;padding:16px;border-radius:999px;font:800 16px Poppins,sans-serif;cursor:pointer')}>Place order</button>
        </div>
      </div>
    </main>
  );
}
