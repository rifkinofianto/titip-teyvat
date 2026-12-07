import PageHeader from '@/components/admin/PageHeader';
import { query } from '@/lib/db';
import { formatDate, rupiah } from '@/lib/format';

export default async function AdminPelanggan() {
  const customers = await query(
    `SELECT u.id, u.name, u.email, u.created_at,
            COUNT(o.id) AS orders, COALESCE(SUM(CASE WHEN o.status IN ('dibayar','diproses','selesai') THEN o.total END), 0) AS spent
     FROM users u LEFT JOIN orders o ON o.user_id = u.id
     WHERE u.role = 'customer' GROUP BY u.id ORDER BY u.created_at DESC`
  );

  return (
    <>
      <PageHeader title="Pelanggan" subtitle={`${customers.length} pelanggan terdaftar`} />
      {customers.length === 0 ? (
        <p className="rounded-lg border border-gray-200 bg-white p-10 text-center text-gray-500">Belum ada pelanggan.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">ID</th>
                <th scope="col" className="px-5 py-3 font-medium">Nama</th>
                <th scope="col" className="px-5 py-3 font-medium">Email</th>
                <th scope="col" className="px-5 py-3 font-medium">Terdaftar</th>
                <th scope="col" className="px-5 py-3 text-right font-medium">Pesanan</th>
                <th scope="col" className="px-5 py-3 text-right font-medium">Total belanja</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3 text-gray-400">{c.id}</td>
                  <td className="px-5 py-3 font-semibold text-gray-900">{c.name}</td>
                  <td className="px-5 py-3 text-gray-600">{c.email}</td>
                  <td className="px-5 py-3 text-gray-500">{formatDate(c.created_at)}</td>
                  <td className="px-5 py-3 text-right text-gray-900">{Number(c.orders)}</td>
                  <td className="px-5 py-3 text-right font-semibold text-gray-900">{rupiah(Number(c.spent))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
