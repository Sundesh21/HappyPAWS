import { css } from '../lib';
import { useStore } from '../store';

export default function Confirmed() {
  const { go, lastEarned, points } = useStore();
  return (
    <main style={css('max-width:640px;margin:0 auto;padding:80px 32px 100px;text-align:center')}>
      <div style={css('width:88px;height:88px;border-radius:50%;background:#FFC93C;display:flex;align-items:center;justify-content:center;font-size:40px;margin:0 auto 22px')}>🎉</div>
      <h1 style={css("margin:0 0 12px;font:800 42px 'Fredoka',sans-serif;color:#22264B")}>Order confirmed!</h1>
      <p style={css('margin:0 0 24px;font:600 16px Poppins,sans-serif;line-height:1.6;color:#5A5F7D')}>Thank you! Your pet's goodies are being packed and will be on their way shortly. A confirmation email is headed to your inbox.</p>
      {lastEarned > 0 && (
        <div style={css('display:inline-flex;flex-direction:column;gap:2px;background:#FFF9E8;border:1.5px solid #FFC93C;border-radius:16px;padding:16px 28px;margin-bottom:28px')}>
          <div style={css("font:800 22px 'Fredoka',sans-serif;color:#22264B")}>💛 +{lastEarned} Paw Points earned</div>
          <div style={css('font:700 13px Poppins,sans-serif;color:#9AA0BF')}>New balance: {points} points</div>
        </div>
      )}
      <button onClick={() => go('listing')} style={css('background:#22264B;color:#fff;border:none;padding:16px 34px;border-radius:999px;font:800 15px Poppins,sans-serif;cursor:pointer')}>Keep shopping</button>
    </main>
  );
}
