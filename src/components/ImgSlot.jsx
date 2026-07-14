import { css } from '../lib';

/* renders a real photo when given `src`, otherwise a striped placeholder slot. */
export default function ImgSlot({ label, src }) {
  if (src) return <img src={src} alt={label} style={css('position:absolute;inset:0;width:100%;height:100%;object-fit:cover')} />;
  return (
    <div style={css('position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:12px;color:#9AA0BF;background:repeating-linear-gradient(45deg,#EEF0F7,#EEF0F7 10px,#F7F8FC 10px,#F7F8FC 20px)')}>
      <span style={{ font: '600 12px monospace' }}>{label}</span>
    </div>
  );
}
