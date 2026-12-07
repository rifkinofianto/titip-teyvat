import Link from 'next/link';
import PageHeader from '@/components/admin/PageHeader';
import StatusBadge from '@/components/StatusBadge';
import { query } from '@/lib/db';
import { formatDate, rupiah } from '@/lib/format';
import { PAYMENT_METHODS, STATUS } from '@/lib/constants';

export default async function AdminPesanan({ searchParams }) {
  const status = Object.keys(STATUS).includes(searchParams?.status) ? searchParams.status : '';
  const orders = await query(
    `SELECT o.*, u.name AS customer FROM orders o JOIN users u ON u.id = o.user_id
     ${status ? 'WHERE o.status = ?' : ''} ORDER BY o.created_at DESC`,
    status ? [status] : []
  );

  const chip = (active) => `rounded-full border px-4 py-1.5 text-sm font-medium ${active ? 'border-primary bg-primary text-white' : 'border-gray-300 bg-white text-gray-700 hover:border-primary'}`;

  return (
    <>
      <PageHeader title="Pesanan" subtitle={`${orders.length} pesanan`} />
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter status">
        <Link href="/admin/pesanan" className={chip(!status)}>Semua</Link>
        {Object.entries(STATUS).map(([key, s]) => (
          <Link key={key} href={`/admin/pesanan?status=${key}`} className={chip(status === key)}>{s.label}</Link>
        ))}
      </div>

      {orders.length === 0 ? (
        <p className="rounded-lg border border-gray-200 bg-white p-10 text-center text-gray-500">Tidak ada pesanan untuk filter ini.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">Referensi</th>
                <th scope="col" className="px-5 py-3 font-medium">Pelanggan</th>
                <th scope="col" className="px-5 py-3 font-medium">Tanggal</th>
                <th scope="col" className="px-5 py-3 font-medium">Pembayaran</th>
                <th scope="col" className="px-5 py-3 font-medium">Status</th>
                <th scope="col" className="px-5 py-3 text-right font-medium">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3"><Link href={`/admin/pesanan/${o.id}`} className="font-semibold text-primary hover:underline">{o.code}</Link></td>
                  <td className="px-5 py-3 text-gray-700">{o.customer}</td>
                  <td className="px-5 py-3 text-gray-500">{formatDate(o.created_at)}</td>
                  <td className="px-5 py-3 text-gray-500">{PAYMENT_METHODS.find((m) => m.id === o.payment_method)?.label}</td>
                  <td className="px-5 py-3"><StatusBadge status={o.status} /></td>
                  <td className="px-5 py-3 text-right font-semibold text-gray-900">{rupiah(o.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
