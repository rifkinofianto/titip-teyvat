import Link from 'next/link';
import PageHeader from '@/components/admin/PageHeader';
import StatusBadge from '@/components/StatusBadge';
import { query, queryOne } from '@/lib/db';
import { formatDate, rupiah } from '@/lib/format';
import { STATUS } from '@/lib/constants';

export default async function AdminDasbor() {
  const revenue = Number((await queryOne("SELECT COALESCE(SUM(total),0) AS v FROM orders WHERE status IN ('dibayar','diproses','selesai')")).v);
  const orderCount = Number((await queryOne('SELECT COUNT(*) AS n FROM orders')).n);
  const customers = Number((await queryOne("SELECT COUNT(*) AS n FROM users WHERE role = 'customer'")).n);
  const products = Number((await queryOne('SELECT COUNT(*) AS n FROM products WHERE active = 1')).n);
  const unread = Number((await queryOne('SELECT COUNT(*) AS n FROM contact_messages WHERE handled = 0')).n);
  const byStatus = await query('SELECT status, COUNT(*) AS n FROM orders GROUP BY status');
  const recent = await query('SELECT o.*, u.name AS customer FROM orders o JOIN users u ON u.id = o.user_id ORDER BY o.created_at DESC LIMIT 8');

  const kpis = [
    { label: 'Pendapatan (sudah dibayar)', value: rupiah(revenue) },
    { label: 'Total pesanan', value: orderCount },
    { label: 'Pelanggan', value: customers },
    { label: 'Produk aktif', value: products },
  ];

  return (
    <>
      <PageHeader title="Dasbor" subtitle="Ringkasan aktivitas toko." />

      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-lg border border-gray-200 bg-white p-5">
            <dt className="text-sm text-gray-500">{k.label}</dt>
            <dd className="mt-2 text-2xl font-bold text-gray-900">{k.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_320px]">
        <section className="rounded-lg border border-gray-200 bg-white" aria-labelledby="terbaru">
          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
            <h2 id="terbaru" className="font-bold text-gray-900">Pesanan terbaru</h2>
            <Link href="/admin/pesanan" className="text-sm font-semibold text-primary hover:underline">Lihat semua</Link>
          </div>
          {recent.length === 0 ? (
            <p className="p-8 text-center text-gray-500">Belum ada pesanan masuk.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-gray-50 text-gray-500">
                  <tr>
                    <th scope="col" className="px-5 py-2.5 font-medium">Referensi</th>
                    <th scope="col" className="px-5 py-2.5 font-medium">Pelanggan</th>
                    <th scope="col" className="px-5 py-2.5 font-medium">Status</th>
                    <th scope="col" className="px-5 py-2.5 text-right font-medium">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recent.map((o) => (
                    <tr key={o.id}>
                      <td className="px-5 py-3"><Link href={`/admin/pesanan/${o.id}`} className="font-semibold text-primary hover:underline">{o.code}</Link><p className="text-xs text-gray-400">{formatDate(o.created_at)}</p></td>
                      <td className="px-5 py-3 text-gray-700">{o.customer}</td>
                      <td className="px-5 py-3"><StatusBadge status={o.status} /></td>
                      <td className="px-5 py-3 text-right font-semibold text-gray-900">{rupiah(o.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="space-y-6">
          <section className="rounded-lg border border-gray-200 bg-white p-5" aria-labelledby="per-status">
            <h2 id="per-status" className="font-bold text-gray-900">Pesanan per status</h2>
            <ul className="mt-4 space-y-3">
              {Object.keys(STATUS).map((key) => (
                <li key={key} className="flex items-center justify-between">
                  <Link href={`/admin/pesanan?status=${key}`}><StatusBadge status={key} /></Link>
                  <span className="font-bold text-gray-900">{Number(byStatus.find((b) => b.status === key)?.n ?? 0)}</span>
                </li>
              ))}
            </ul>
          </section>

          <Link href="/admin/pesan" className="block rounded-lg border border-gray-200 bg-white p-5 hover:border-primary">
            <p className="text-sm text-gray-500">Pesan belum ditangani</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">{unread}</p>
          </Link>
        </div>
      </div>
    </>
  );
}
