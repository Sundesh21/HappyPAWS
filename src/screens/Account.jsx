import { useState } from 'react';
import { css, money } from '../lib';
import { useStore } from '../store';

export default function Account() {
  const { go, points, isMember, getPass, user, isLoggedIn, login, logout, pending } = useStore();
  const [email, setEmail] = useState('');
  const rows = [
    ['📦', 'Track your orders', 'Live delivery updates', null],
    ['🎟️', 'HappyPaws Pass', isMember ? "Active — 15% off everything" : 'Add the Pass for 15% off everything', isMember ? null : getPass],
    ['💛', 'Earn Paw Points', `Earn 1 point for every ${money(1)} spent`, null]
  ];
  const pendingMsg = pending === 'checkout' ? 'Please sign in to place your order.'
    : pending === 'pass' ? 'Please sign in to get the HappyPaws Pass.' : '';
  return (
    <main style={css('max-width:1000px;margin:0 auto;padding:60px 32px 90px;display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center')}>
      {isLoggedIn ? (
        <div style={css('background:#fff;border:1.5px solid #ECEEF6;border-radius:24px;padding:38px')}>
          <h1 style={css("margin:0 0 8px;font:800 34px 'Fredoka',sans-serif;color:#22264B")}>Hi there 👋</h1>
          <p style={css('margin:0 0 24px;font:600 15px Poppins,sans-serif;color:#9AA0BF')}>Signed in as <strong style={css('color:#22264B')}>{user.email}</strong></p>
          <button className="hp-cta" onClick={logout} style={css('background:#22264B;color:#fff;border:none;padding:15px 28px;border-radius:999px;font:800 15px Poppins,sans-serif;cursor:pointer')}>Sign out</button>
        </div>
      ) : (
        <div style={css('background:#fff;border:1.5px solid #ECEEF6;border-radius:24px;padding:38px')}>
          <h1 style={css("margin:0 0 8px;font:800 34px 'Fredoka',sans-serif;color:#22264B")}>Welcome back</h1>
          <p style={css('margin:0 0 24px;font:600 15px Poppins,sans-serif;color:#9AA0BF')}>Sign in to manage orders, your Pass &amp; Paw Points.</p>
          {pendingMsg && <div style={css('background:#FFF9E8;border:1.5px solid #FFC93C;border-radius:12px;padding:12px 16px;margin-bottom:16px;font:700 13px Poppins,sans-serif;color:#22264B')}>🔒 {pendingMsg}</div>}
          <form onSubmit={(e) => { e.preventDefault(); login(email); }} style={css('display:flex;flex-direction:column;gap:12px')}>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email address" style={css('border:1.5px solid #ECEEF6;border-radius:12px;padding:14px 16px;font:600 14px Poppins,sans-serif;outline:none')} />
            <input placeholder="Password" type="password" style={css('border:1.5px solid #ECEEF6;border-radius:12px;padding:14px 16px;font:600 14px Poppins,sans-serif;outline:none')} />
            <button type="submit" className="hp-cta" style={css('background:#FFC93C;color:#22264B;border:none;padding:15px;border-radius:999px;font:800 15px Poppins,sans-serif;cursor:pointer;margin-top:6px')}>Sign in</button>
            <div style={css('text-align:center;font:600 13px Poppins,sans-serif;color:#9AA0BF')}>New here? <span style={css('color:#F5B800;font-weight:800;cursor:pointer')}>Create an account</span></div>
          </form>
        </div>
      )}
      <div style={css('display:flex;flex-direction:column;gap:16px')}>
        <div style={css('display:flex;align-items:center;justify-content:space-between;background:#22264B;color:#fff;padding:22px 24px;border-radius:20px')}>
          <div><div style={css('font:800 13px Poppins,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#FFC93C')}>Paw Points</div><div style={css('font:600 13px Poppins,sans-serif;color:#B9BDD6')}>Your rewards balance</div></div>
          <div style={css("font:800 40px 'Fredoka',sans-serif;color:#FFC93C")}>{points} 💛</div>
        </div>
        {rows.map((r, i) => (
          <div key={i} onClick={r[3] || undefined} style={{ ...css('display:flex;gap:14px;align-items:center;background:#F7F8FC;padding:18px 20px;border-radius:16px'), cursor: r[3] ? 'pointer' : 'default' }}><span style={css('font-size:24px')}>{r[0]}</span><div><div style={css('font:800 15px Poppins,sans-serif')}>{r[1]}</div><div style={css('font:600 13px Poppins,sans-serif;color:#9AA0BF')}>{r[2]}</div></div></div>
        ))}
      </div>
    </main>
  );
}
