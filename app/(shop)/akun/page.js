import Link from 'next/link';
import Breadcrumb from '@/components/shop/Breadcrumb';
import { requireUser } from '@/lib/auth';
import { logoutAction } from '@/lib/actions';
import { UserIcon, CartIcon, ShieldIcon } from '@/components/icons';

export const metadata = { title: 'Akun saya' };
export const dynamic = 'force-dynamic';

export default async function AkunPage() {
  const user = await requireUser('/akun');
  const tile = 'card flex flex-col items-center gap-3 p-8 text-center transition hover:border-primary hover:shadow-md';

  return (
    <>
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Akun saya' }]} />
      <div className="shop-container py-8">
        <h1 className="page-title">Akun saya</h1>
        <p className="mt-1 text-gray-600">Halo, {user.name}.</p>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <li>
            <Link href="/akun/informasi" className={tile}>
              <UserIcon className="h-10 w-10 text-primary" />
              <span className="font-semibold text-gray-900">Informasi pribadi</span>
              <span className="text-sm text-gray-500">Ubah nama, email, dan password.</span>
            </Link>
          </li>
          <li>
            <Link href="/pesanan" className={tile}>
              <CartIcon className="h-10 w-10 text-primary" />
              <span className="font-semibold text-gray-900">Riwayat pesanan</span>
              <span className="text-sm text-gray-500">Lihat status dan detail pesananmu.</span>
            </Link>
          </li>
          {user.role === 'admin' && (
            <li>
              <Link href="/admin" className={tile}>
                <ShieldIcon className="h-10 w-10 text-primary" />
                <span className="font-semibold text-gray-900">Panel admin</span>
                <span className="text-sm text-gray-500">Kelola pesanan dan produk.</span>
              </Link>
            </li>
          )}
        </ul>

        <form action={logoutAction} className="mt-8">
          <button type="submit" className="btn-light">Keluar</button>
        </form>
      </div>
    </>
  );
}
