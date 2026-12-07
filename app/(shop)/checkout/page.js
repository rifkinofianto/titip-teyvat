import Breadcrumb from '@/components/shop/Breadcrumb';
import CheckoutForm from '@/components/forms/CheckoutForm';
import { requireUser } from '@/lib/auth';

export const metadata = { title: 'Checkout' };
export const dynamic = 'force-dynamic';

export default async function CheckoutPage() {
  const user = await requireUser('/checkout');
  return (
    <>
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Keranjang', href: '/keranjang' }, { label: 'Checkout' }]} />
      <div className="shop-container py-8">
        <h1 className="page-title mb-6">Checkout</h1>
        <CheckoutForm user={user} />
      </div>
    </>
  );
}
