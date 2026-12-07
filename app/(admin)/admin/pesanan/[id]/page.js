import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/admin/PageHeader';
import StatusBadge from '@/components/StatusBadge';
import OrderTimeline from '@/components/shop/OrderTimeline';
import { getOrderWithItems } from '@/lib/queries';
import { adminUpdateStatusAction } from '@/lib/actions';
import { ADMIN_ACTION_LABEL, ADMIN_TRANSITIONS, PAYMENT_METHODS } from '@/lib/constants';
import { formatDate, rupiah } from '@/lib/format';

export default async function AdminDetailPesanan({ params }) {
  const order = await getOrderWithItems(Number(params.id));
  if (!order) notFound();

  const actions = ADMIN_TRANSITIONS[order.status] ?? [];
  const methodLabel = PAYMENT_METHODS.find((m) => m.id === order.payment_method)?.label ?? order.payment_method;
  const box = 'rounded-lg border border-gray-200 bg-white';

  return (
    <>
      <Link href="/admin/pesanan" className="text-sm text-gray-500 hover:text-primary">‹ Semua pesanan</Link>
      <div className="mt-2">
        <PageHeader
          title={`Pesanan ${order.code}`}
          subtitle={`Dibuat ${formatDate(order.created_at)}${order.paid_at ? ` · Dibayar ${formatDate(order.paid_at)}` : ''}`}
          action={<StatusBadge status={order.status} />}
        />
      </div>

      <div className={`${box} mb-6 p-5`}><OrderTimeline status={order.status} /></div>

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section className={box} aria-labelledby="items">
            <h2 id="items" className="border-b border-gray-200 px-5 py-4 font-bold text-gray-900">Layanan dipesan</h2>
            <ul className="divide-y divide-gray-100 px-5">
              {order.items.map((it) => (
                <li key={it.id} className="flex justify-between gap-4 py-3 text-sm">
                  <span className="text-gray-800">{it.name} <span className="text-gray-400">× {it.qty}</span></span>
                  <span className="font-medium text-gray-900">{rupiah(it.unit_price * it.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between border-t border-gray-200 px-5 py-4">
              <span className="font-bold text-gray-900">Total</span>
              <span className="text-lg font-bold text-gray-900">{rupiah(order.total)}</span>
            </div>
          </section>

          <section className={box} aria-labelledby="game">
            <h2 id="game" className="border-b border-gray-200 px-5 py-4 font-bold text-gray-900">Data akun game</h2>
            <dl className="grid gap-4 p-5 text-sm sm:grid-cols-2">
              <div><dt className="text-gray-500">UID</dt><dd className="font-medium text-gray-900">{order.game_uid}</dd></div>
              <div><dt className="text-gray-500">Server</dt><dd className="font-medium text-gray-900">{order.game_server}</dd></div>
              <div><dt className="text-gray-500">Nama karakter</dt><dd className="font-medium text-gray-900">{order.nickname || '-'}</dd></div>
              <div><dt className="text-gray-500">Metode pembayaran</dt><dd className="font-medium text-gray-900">{methodLabel}</dd></div>
              {order.notes && <div className="sm:col-span-2"><dt className="text-gray-500">Catatan</dt><dd className="whitespace-pre-line font-medium text-gray-900">{order.notes}</dd></div>}
            </dl>
          </section>
        </div>

        <aside className="space-y-6">
          <section className={`${box} p-5`} aria-labelledby="cust">
            <h2 id="cust" className="font-bold text-gray-900">Pelanggan</h2>
            <p className="mt-3 text-gray-900">{order.customer_name}</p>
            <p className="text-sm text-gray-500">{order.customer_email}</p>
          </section>

          <section className={`${box} space-y-3 p-5`} aria-labelledby="aksi">
            <h2 id="aksi" className="font-bold text-gray-900">Ubah status</h2>
            {actions.length === 0 ? (
              <p className="text-sm text-gray-500">Pesanan ini sudah final, status tidak bisa diubah.</p>
            ) : (
              actions.map((s) => (
                <form key={s} action={adminUpdateStatusAction}>
                  <input type="hidden" name="orderId" value={order.id} />
                  <input type="hidden" name="status" value={s} />
                  <button type="submit" className={s === 'dibatalkan' ? 'btn-light w-full !text-red-700' : 'btn-primary w-full'}>{ADMIN_ACTION_LABEL[s]}</button>
                </form>
              ))
            )}
          </section>
        </aside>
      </div>
    </>
  );
}
