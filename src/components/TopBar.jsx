import { css } from '../lib';

export default function TopBar() {
  return (
    <div style={css('background:#E9ECF8')}>
      <div style={css('max-width:1280px;margin:0 auto;padding:11px 32px;display:flex;align-items:center;justify-content:space-between;font:600 14px Poppins,sans-serif;color:#22264B')}>
        <div style={css('display:flex;align-items:center;gap:34px')}>
          <span style={css('display:flex;align-items:center;gap:8px')}>📍 POKHARA&nbsp;</span>
          <span style={css('display:flex;align-items:center;gap:8px')}>+977 9862385929</span>
        </div>
        <div style={css('display:flex;align-items:center;gap:24px')}>
          <span>🇬🇧 English ▾</span>
          <span>🇺🇸 USD $ ▾</span>
        </div>
      </div>
    </div>
  );
}
