import { css } from '../lib';
import { useStore } from '../store';

export default function Toast() {
  const { toast, go } = useStore();
  if (!toast) return null;
  return (
    <div style={css('position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:#22264B;color:#fff;padding:15px 24px;border-radius:999px;font:800 15px Poppins,sans-serif;display:flex;align-items:center;gap:14px;box-shadow:0 18px 44px rgba(34,38,75,.35);z-index:100;animation:toastIn .3s ease')}>
      <span>✓ {toast}</span>
      <span onClick={() => go('cart')} style={css('color:#FFC93C;cursor:pointer')}>View cart →</span>
    </div>
  );
}
