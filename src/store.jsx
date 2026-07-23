import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { PRODUCTS, HERO_SLIDES, PASS } from './data';
import { enrich, money, setCurrency, fontStacks } from './lib';

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

export function StoreProvider({ navFont = 'Nunito', navHoverColor = '#F5B800', children }) {
  const [screen, setScreen] = useState('home');
  const [activeId, setActiveId] = useState('d1');
  const [cart, setCart] = useState([]);
  const [animal, setAnimal] = useState('all');
  const [ptype, setPtype] = useState('all');
  const [onlySale, setOnlySale] = useState(false);
  const [sort, setSort] = useState('featured');
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState(null);
  const [hero, setHero] = useState(0);
  const [points, setPoints] = useState(0);   // Paw Points balance (session-only)
  const [lastEarned, setLastEarned] = useState(0);
  const [wishlist, setWishlist] = useState([]);   // saved product ids
  const [user, setUser] = useState(null);         // { email } when signed in
  const [pending, setPending] = useState(null);   // action to resume after login: 'checkout' | 'pass'
  const [theme, setTheme] = useState('light');    // 'light' | 'dark'
  const [currency, setCurrencyState] = useState('USD');   // 'USD' | 'NPR'
  setCurrency(currency);   // provider renders before children, so money() is current for this pass
  const toastTimer = useRef(null);
  const heroTimer = useRef(null);

  const startHeroTimer = useCallback(() => {
    clearInterval(heroTimer.current);
    heroTimer.current = setInterval(() => setHero((h) => (h + 1) % HERO_SLIDES.length), 5000);
  }, []);
  useEffect(() => { startHeroTimer(); return () => { clearInterval(heroTimer.current); clearTimeout(toastTimer.current); }; }, [startHeroTimer]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);   // drives page bg + image re-invert
  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  const gotoHero = (i) => { startHeroTimer(); setHero((i + HERO_SLIDES.length) % HERO_SLIDES.length); };

  const go = (s) => { setScreen(s); window.scrollTo(0, 0); };
  const goShopFor = (a) => { setAnimal(a); setPtype('all'); setOnlySale(false); setScreen('listing'); window.scrollTo(0, 0); };
  const goProduct = (id) => { setActiveId(id); setQty(1); setScreen('product'); window.scrollTo(0, 0); };

  const isMember = cart.some((x) => x.id === 'pass');   // owning the Pass unlocks 15% off

  const addToCart = (id, q = 1) => {
    setCart((prev) => {
      const next = prev.slice();
      const i = next.findIndex((x) => x.id === id);
      if (i >= 0) { if (id !== 'pass') next[i] = { id, qty: next[i].qty + q }; }   // Pass never stacks
      else next.push({ id, qty: id === 'pass' ? 1 : q });
      return next;
    });
    setToast(id === 'pass' ? 'Pass added — 15% off unlocked' : 'Added to cart');
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  };
  // login gate: returns true if signed in, else stashes intent and sends to the login screen
  const requireLogin = (intent) => { if (user) return true; setPending(intent); go('account'); return false; };
  const login = (email) => {
    setUser({ email: email || 'you@happypaws.com' });
    const resume = pending; setPending(null);
    if (resume === 'pass') { addToCart('pass'); go('cart'); }
    else if (resume === 'checkout') go('checkout');
    else go('home');
  };
  const logout = () => setUser(null);

  const getPass = () => { if (requireLogin('pass')) addToCart('pass'); };
  const updateQty = (id, d) =>
    setCart((prev) => prev.map((x) => (x.id === id) ? { ...x, qty: x.qty + d } : x).filter((x) => x.qty > 0));
  const removeItem = (id) => setCart((prev) => prev.filter((x) => x.id !== id));
  const placeOrder = (earned = 0) => { setPoints((p) => p + earned); setLastEarned(earned); setCart([]); go('confirmed'); };

  const toggleWish = (id) => setWishlist((w) => w.includes(id) ? w.filter((x) => x !== id) : [...w, id]);
  const inWish = (id) => wishlist.includes(id);

  const en = (p) => enrich(p, goProduct, addToCart, isMember);
  const cartCount = cart.reduce((a, b) => a + b.qty, 0);

  const value = {
    screen, go, goShopFor, goProduct,
    activeId, qty, setQty,
    cart, cartCount, isMember, addToCart, getPass, updateQty, removeItem, placeOrder,
    points, lastEarned,
    wishlist, wishCount: wishlist.length, toggleWish, inWish,
    user, isLoggedIn: !!user, pending, login, logout, requireLogin,
    theme, toggleTheme,
    currency, setCurrency: setCurrencyState, money,
    animal, setAnimal, ptype, setPtype, onlySale, setOnlySale, sort, setSort,
    hero, gotoHero, toast,
    en, navFontStack: fontStacks[navFont] || fontStacks.Poppins, navHoverColor
  };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

/* cart line items + totals — shared by Cart and Checkout */
export function useCartDetailed() {
  const { cart, en, isMember, updateQty, removeItem } = useStore();
  let subtotal = 0, savings = 0;
  const cartDetailed = cart.map((ci) => {
    if (ci.id === 'pass') {
      subtotal += PASS.price;
      return {
        id: 'pass', isPass: true, name: PASS.name, qty: 1,
        planLabel: PASS.blurb, unitStr: money(PASS.price), lineStr: money(PASS.price),
        remove: () => removeItem('pass')
      };
    }
    const p = PRODUCTS.find((x) => x.id === ci.id);
    const u = isMember ? p.price * 0.85 : p.price;
    subtotal += u * ci.qty;
    if (isMember) savings += (p.price - u) * ci.qty;
    return {
      ...en(p), qty: ci.qty,
      planLabel: isMember ? 'Member price · 15% off' : 'One-time purchase',
      unitStr: money(u), lineStr: money(u * ci.qty),
      inc: () => updateQty(ci.id, 1), dec: () => updateQty(ci.id, -1), remove: () => removeItem(ci.id)
    };
  });
  const shipping = (subtotal === 0 || subtotal >= 49 || isMember) ? 0 : 6;   // Pass members ship free
  return { cartDetailed, subtotal, savings, shipping };
}
