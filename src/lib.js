/* tiny CSS-string -> React style-object helper (keeps styles readable & 1:1 with the design) */
export function css(str) {
  const o = {};
  for (const decl of str.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const k = decl.slice(0, i).trim();
    const v = decl.slice(i + 1).trim();
    if (!k) continue;
    o[k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = v;
  }
  return o;
}

/* All prices are authored in USD; NPR is a display-only conversion.
   ponytail: module-level currency + fixed rate — swap for a live FX fetch if rates need to be real. */
export const NPR_RATE = 154;
let currency = 'USD';
export const setCurrency = (c) => { currency = c; };
export const money = (n) =>
  currency === 'NPR'
    ? '₨' + Math.round(Number(n) * NPR_RATE).toLocaleString('en-IN')
    : '$' + Number(n).toFixed(2);

export const fontStacks = {
  Fredoka: "'Fredoka',sans-serif",
  Poppins: 'Poppins,sans-serif',
  Quicksand: 'Quicksand,sans-serif',
  'Baloo 2': "'Baloo 2',sans-serif",
  Nunito: 'Nunito,sans-serif'
};

/* attach display strings + click handlers to a raw product.
   isMember → show the 15%-off Pass price with the list price struck through. */
export function enrich(p, goProduct, addToCart, isMember) {
  const eff = isMember ? p.price * 0.85 : p.price;
  const strike = isMember ? p.price : p.oldPrice;   // member price beats any existing sale
  const onSale = isMember || !!p.oldPrice;
  const savePct = isMember ? 15 : (p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);
  const full = Math.round(p.rating);
  return {
    ...p,
    priceStr: money(eff),
    onSale,
    oldStr: onSale ? money(strike) : '',
    savePct,
    starStr: '★'.repeat(full) + '☆'.repeat(5 - full),
    ratingStr: p.rating.toFixed(1),
    reviewsList: (p.reviewsList || []).map((rv) => ({ ...rv, stars: '★'.repeat(rv.r) + '☆'.repeat(5 - rv.r) })),
    open: () => goProduct(p.id),
    add: () => addToCart(p.id, 1)
  };
}
