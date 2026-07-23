import { css } from '../lib';
import { useStore } from '../store';

export default function TopBar() {
  const { currency, setCurrency } = useStore();
  return (
    <div style={css('background:#E9ECF8')}>
      <div style={css('max-width:1280px;margin:0 auto;padding:11px 32px;display:flex;align-items:center;justify-content:space-between;font:600 14px Poppins,sans-serif;color:#22264B')}>
        <div style={css('display:flex;align-items:center;gap:34px')}>
          <span style={css('display:flex;align-items:center;gap:8px')}>📍 POKHARA&nbsp;</span>
          <span style={css('display:flex;align-items:center;gap:8px')}>+977 9862385929</span>
        </div>
        <div style={css('display:flex;align-items:center;gap:24px')}>
          <span>🇬🇧 English</span>
          <select
            aria-label="Currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            style={css('background:transparent;border:0;font:600 14px Poppins,sans-serif;color:#22264B;cursor:pointer')}
          >
            <option value="USD">🇺🇸 USD $</option>
            <option value="NPR">🇳🇵 NPR ₨</option>
          </select>
        </div>
      </div>
    </div>
  );
}
