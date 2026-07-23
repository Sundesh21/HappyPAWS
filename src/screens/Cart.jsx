import { css, money } from '../lib';
import { useStore, useCartDetailed } from '../store';
import ImgSlot from '../components/ImgSlot';

export default function Cart() {
  const { cart, go, isMember, getPass } = useStore();
  const { cartDetailed, subtotal, savings, shipping } = useCartDetailed();

  return (
    <main style={css('max-width:1100px;margin:0 auto;padding:38px 32px 80px')}>
      <h1 style={css("margin:0 0 28px;font:800 44px 'Fredoka',sans-serif;color:#22264B")}>Your cart</h1>
      {cart.length === 0 ? (
        <div style={css('text-align:center;padding:80px 20px;background:#F7F8FC;border-radius:24px')}>
          <div style={css('font-size:48px;margin-bottom:14px')}>🛍</div>
          <h2 style={css("margin:0 0 8px;font:800 26px 'Fredoka',sans-serif")}>Your cart is empty</h2>
          <p style={css('margin:0 0 22px;color:#9AA0BF;font:600 15px Poppins,sans-serif')}>Let's find something delicious for your best friend.</p>
          <button className="hp-cta" onClick={() => go('listing')} style={css('background:#FFC93C;color:#22264B;border:none;padding:16px 34px;border-radius:999px;font:800 15px Poppins,sans-serif;cursor:pointer')}>Start shopping</button>
        </div>
      ) : (
        <div style={css('display:grid;grid-template-columns:1fr 340px;gap:36px;align-items:start')}>
          <div style={css('display:flex;flex-direction:column;gap:14px')}>
            {cartDetailed.map((ci, i) => (
              <div key={i} style={css('display:flex;gap:18px;align-items:center;background:#fff;border:1.5px solid #ECEEF6;border-radius:18px;padding:16px')}>
                <div style={css('width:88px;height:88px;border-radius:14px;overflow:hidden;background:#F7F8FC;flex-shrink:0;position:relative')}>
                  {ci.isPass ? <div style={css('position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:40px;background:#FFF4D6')}>💛</div> : <ImgSlot label={ci.name} src={ci.img} />}
                </div>
                <div style={css('flex:1')}>
                  <div style={css("font:800 17px 'Fredoka',sans-serif;color:#22264B")}>{ci.name}</div>
                  <div style={css('font:600 13px Poppins,sans-serif;color:#9AA0BF;margin:3px 0 8px')}>{ci.planLabel}{ci.isPass ? '' : ` · ${ci.unitStr} each`}</div>
                  {!ci.isPass && (
                    <div style={css('display:flex;align-items:center;border:1.5px solid #ECEEF6;border-radius:999px;overflow:hidden;width:fit-content')}>
                      <button onClick={ci.dec} style={css('width:34px;height:36px;border:none;background:#fff;font-size:18px;cursor:pointer')}>−</button>
                      <span style={css('width:34px;text-align:center;font:800 14px Poppins,sans-serif')}>{ci.qty}</span>
                      <button onClick={ci.inc} style={css('width:34px;height:36px;border:none;background:#fff;font-size:16px;cursor:pointer')}>+</button>
                    </div>
                  )}
                </div>
                <div style={css('text-align:right')}>
                  <div style={css("font:800 19px 'Fredoka',sans-serif")}>{ci.lineStr}</div>
                  <button onClick={ci.remove} style={css('background:none;border:none;color:#9AA0BF;font:600 13px Poppins,sans-serif;cursor:pointer;text-decoration:underline;margin-top:6px')}>Remove</button>
                </div>
              </div>
            ))}
            {!isMember && (
              <div onClick={getPass} style={css('display:flex;align-items:center;justify-content:space-between;gap:12px;background:#22264B;color:#fff;border-radius:18px;padding:18px 20px;cursor:pointer')}>
                <div><div style={css("font:800 16px 'Fredoka',sans-serif;color:#FFC93C")}>💛 Add the HappyPaws Pass</div><div style={css('font:600 13px Poppins,sans-serif;color:#B9BDD6')}>Pay {money(19)} once and take 15% off every item in this cart.</div></div>
                <span style={css('background:#FFC93C;color:#22264B;border:none;padding:11px 18px;border-radius:999px;font:800 13px Poppins,sans-serif;white-space:nowrap')}>Add Pass</span>
              </div>
            )}
          </div>
          <div style={css('background:#F7F8FC;border-radius:20px;padding:26px;position:sticky;top:118px')}>
            <h2 style={css("margin:0 0 18px;font:800 22px 'Fredoka',sans-serif")}>Order summary</h2>
            <div style={css('display:flex;justify-content:space-between;margin-bottom:10px;font:600 15px Poppins,sans-serif;color:#5A5F7D')}><span>Subtotal</span><span>{money(subtotal)}</span></div>
            {savings > 0 && <div style={css('display:flex;justify-content:space-between;margin-bottom:10px;font:700 15px Poppins,sans-serif;color:#2E9E6B')}><span>Pass savings (15%)</span><span>−{money(savings)}</span></div>}
            <div style={css('display:flex;justify-content:space-between;margin-bottom:10px;font:600 15px Poppins,sans-serif;color:#5A5F7D')}><span>Shipping</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
            <div style={css('font:600 12px Poppins,sans-serif;color:#9AA0BF;margin-bottom:10px')}>{isMember ? '💛 Free shipping with your Pass' : (subtotal >= 49 || subtotal === 0 ? '🎉 You have free shipping!' : `Free shipping on orders over ${money(49)}`)}</div>
            <div style={css("border-top:1.5px solid #E4E7F2;margin:14px 0;padding-top:14px;display:flex;justify-content:space-between;font:800 22px 'Fredoka',sans-serif")}><span>Total</span><span>{money(subtotal + shipping)}</span></div>
            <button className="hp-cta" onClick={() => go('checkout')} style={css('width:100%;background:#FFC93C;color:#22264B;border:none;padding:16px;border-radius:999px;font:800 16px Poppins,sans-serif;cursor:pointer')}>Checkout →</button>
            <button onClick={() => go('listing')} style={css('width:100%;background:none;border:none;color:#5A5F7D;font:700 14px Poppins,sans-serif;cursor:pointer;margin-top:12px;text-decoration:underline')}>Continue shopping</button>
          </div>
        </div>
      )}
    </main>
  );
}
