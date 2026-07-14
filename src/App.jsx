import { css } from './lib';
import { StoreProvider, useStore } from './store';
import './styles.css';
import TopBar from './components/TopBar';
import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Home from './screens/Home';
import Listing from './screens/Listing';
import Product from './screens/Product';
import Cart from './screens/Cart';
import Checkout from './screens/Checkout';
import Wishlist from './screens/Wishlist';
import Confirmed from './screens/Confirmed';
import About from './screens/About';
import Blog from './screens/Blog';
import Account from './screens/Account';

const SCREENS = {
  home: Home, listing: Listing, product: Product, cart: Cart,
  checkout: Checkout, confirmed: Confirmed, wishlist: Wishlist, about: About, blog: Blog, account: Account
};

function Store() {
  const { screen, theme } = useStore();
  const Screen = SCREENS[screen] || Home;
  const dark = theme === 'dark' ? { filter: 'invert(1) hue-rotate(180deg)' } : null;
  return (
    <div style={{ ...css('min-height:100vh;background:#fff;color:#22264B;font-family:Poppins,sans-serif'), ...dark }}>
      <TopBar />
      <Header />
      <Screen />
      <Footer />
      <Toast />
    </div>
  );
}

export default function App({ navFont = 'Nunito', navHoverColor = '#F5B800' }) {
  return (
    <StoreProvider navFont={navFont} navHoverColor={navHoverColor}>
      <Store />
    </StoreProvider>
  );
}
