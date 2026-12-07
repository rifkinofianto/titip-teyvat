import Link from 'next/link';
import Breadcrumb from '@/components/shop/Breadcrumb';
import StatusBadge from '@/components/StatusBadge';
import { requireUser } from '@/lib/auth';
import { query } from '@/lib/db';
import { formatDate, rupiah } from '@/lib/format';
import { PAYMENT_METHODS } from '@/lib/constants';

export const metadata = { title: 'Riwayat pesanan' };
export const dynamic = 'force-dynamic';

export default async function PesananPage() {
  const user = await requireUser('/pesanan');
  const orders = await query('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [user.id]);

  return (
    <>
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Akun saya', href: '/akun' }, { label: 'Riwayat pesanan' }]} />
      <div className="shop-container py-8">
        <h1 className="page-title">Riwayat pesanan</h1>
        <p className="mt-1 text-gray-600">Berikut pesanan yang pernah kamu buat.</p>

        {orders.length === 0 ? (
          <div className="card mt-8 p-10 text-center">
            <p className="text-lg font-semibold text-gray-900">Kamu belum punya pesanan.</p>
            <Link href="/layanan" className="btn-primary mt-5">Lihat semua layanan</Link>
          </div>
        ) : (
          <div className="card mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-gray-200 bg-gray-50 text-gray-600">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Referensi</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Tanggal</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Total</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Pembayaran</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-5 py-3 text-right font-semibold"><span className="sr-only">Aksi</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="px-5 py-4 font-semibold text-gray-900">{o.code}</td>
                    <td className="px-5 py-4 text-gray-600">{formatDate(o.created_at)}</td>
                    <td className="px-5 py-4 font-semibold text-gray-900">{rupiah(o.total)}</td>
                    <td className="px-5 py-4 text-gray-600">{PAYMENT_METHODS.find((m) => m.id === o.payment_method)?.label}</td>
                    <td className="px-5 py-4"><StatusBadge status={o.status} /></td>
                    <td className="px-5 py-4 text-right"><Link href={`/pesanan/${o.id}`} className="font-semibold text-primary hover:underline">Detail</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
