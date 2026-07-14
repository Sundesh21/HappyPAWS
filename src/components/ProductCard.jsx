import { css } from '../lib';
import { useStore } from '../store';
import ImgSlot from './ImgSlot';

export default function ProductCard({ item }) {
  const { inWish, toggleWish } = useStore();
  const wished = inWish(item.id);
  return (
    <div className="hp-card" style={css('background:#fff;border:1px solid #ECEEF6;border-radius:18px;overflow:hidden;display:flex;flex-direction:column')}>
      <div style={css('position:relative;aspect-ratio:1/1;background:#F7F8FC;cursor:pointer;overflow:hidden')} onClick={item.open}>
        <div className="hp-card-img" style={css('position:absolute;inset:0;transition:transform .55s cubic-bezier(.22,1,.36,1);will-change:transform')}>
          <ImgSlot label={item.slotHint} src={item.img} />
        </div>
        {item.onSale && <div style={css('position:absolute;top:12px;left:12px;background:#FFC93C;color:#22264B;font:800 12px Poppins,sans-serif;padding:5px 11px;border-radius:999px')}>-{item.savePct}%</div>}
        <button onClick={(e) => { e.stopPropagation(); toggleWish(item.id); }} title={wished ? 'Remove from wishlist' : 'Add to wishlist'} style={{ ...css('position:absolute;top:10px;right:10px;width:36px;height:36px;border-radius:50%;border:none;background:rgba(255,255,255,.92);cursor:pointer;font-size:17px;display:flex;align-items:center;justify-content:center;z-index:2;line-height:1'), color: wished ? '#FFB43A' : '#9AA0BF' }}>{wished ? '★' : '☆'}</button>
      </div>
      <div style={css('padding:15px 18px 18px;display:flex;flex-direction:column;gap:7px;flex:1')}>
        <div style={css('font:800 10px Poppins,sans-serif;letter-spacing:.11em;text-transform:uppercase;color:#9AA0BF')}>{item.typeLabel}</div>
        <h3 onClick={item.open} style={css("margin:0;font:700 17px 'Fredoka',sans-serif;line-height:1.22;cursor:pointer;color:#22264B")}>{item.name}</h3>
        <div style={css('display:flex;align-items:center;gap:6px;font-size:13px')}>
          <span style={css('color:#FFB43A;letter-spacing:1.5px;font-size:12px')}>{item.starStr}</span>
          <span style={css('color:#9AA0BF;font-family:Poppins,sans-serif')}>({item.reviews})</span>
        </div>
        <div style={css('margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:8px')}>
          <div style={css('display:flex;align-items:baseline;gap:7px')}>
            <span style={css('font:800 19px Poppins,sans-serif;color:#22264B')}>{item.priceStr}</span>
            {item.onSale && <span style={css('font:400 13px Poppins,sans-serif;color:#9AA0BF;text-decoration:line-through')}>{item.oldStr}</span>}
          </div>
          <button className="hp-add" onClick={item.add} style={css('background:#22264B;color:#fff;border:none;width:42px;height:42px;border-radius:50%;font-size:22px;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1')}>+</button>
        </div>
      </div>
    </div>
  );
}
