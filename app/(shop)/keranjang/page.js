import Breadcrumb from '@/components/shop/Breadcrumb';
import CartView from '@/components/shop/CartView';

export const metadata = { title: 'Keranjang' };

export default function KeranjangPage() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Keranjang' }]} />
      <div className="shop-container py-8">
        <h1 className="page-title mb-6">Keranjang belanja</h1>
        <CartView />
      </div>
    </>
  );
}
