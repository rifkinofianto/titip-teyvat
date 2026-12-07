import { CartProvider } from '@/components/CartProvider';
import SiteHeader from '@/components/shop/SiteHeader';
import Footer from '@/components/shop/Footer';
import CartModal from '@/components/shop/CartModal';

export default function ShopLayout({ children }) {
  return (
    <CartProvider>
      <SiteHeader />
      <main>{children}</main>
      <Footer />
      <CartModal />
    </CartProvider>
  );
}
