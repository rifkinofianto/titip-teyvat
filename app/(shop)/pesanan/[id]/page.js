import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/shop/Breadcrumb';
import StatusBadge from '@/components/StatusBadge';
import OrderTimeline from '@/components/shop/OrderTimeline';
import ClearCart from '@/components/ClearCart';
import { requireUser } from '@/lib/auth';
import { getOrderWithItems, getProductById } from '@/lib/queries';
import { formatDate, rupiah } from '@/lib/format';
import { PAYMENT_METHODS } from '@/lib/constants';
import { cancelOrderAction, simulatePaymentAction } from '@/lib/actions';
import { payment, waLink } from '@/lib/site';
import { CheckIcon } from '@/components/icons';

export const dynamic = 'force-dynamic';

export function generateMetadata() {
  return { title: 'Detail pesanan' };
}

function Row({ k, v, strong }) {
  return (
    <div className="flex justify-between gap-4 py-1.5">
      <dt className="text-gray-600">{k}</dt>
      <dd className={strong ? 'font-bold text-gray-900' : 'font-medium text-gray-900'}>{v}</dd>
    </div>
  );
}

function PaymentInstruction({ method, total }) {
  if (method === 'transfer') {
    return (
      <dl className="text-sm">
        <Row k="Bank" v={payment.transfer.bank} />
        <Row k="No. rekening" v={payment.transfer.number} />
        <Row k="Atas nama" v={payment.transfer.holder} />
        <Row k="Nominal" v={rupiah(total)} strong />
      </dl>
    );
  }
  if (method === 'ewallet') {
    return (
      <dl className="text-sm">
        <Row k="E-wallet" v={payment.ewallet.provider} />
        <Row k="Nomor" v={payment.ewallet.number} />
        <Row k="Atas nama" v={payment.ewallet.holder} />
        <Row k="Nominal" v={rupiah(total)} strong />
      </dl>
    );
  }
  return <p className="text-sm text-gray-700">{payment.qris}</p>;
}

export default async function DetailPesanan({ params, searchParams }) {
  const user = await requireUser(`/pesanan/${params.id}`);
  const order = await getOrderWithItems(Number(params.id));
  if (!order || (order.user_id !== user.id && user.role !== 'admin')) notFound();

  const isNew = searchParams?.baru === '1';
  const methodLabel = PAYMENT_METHODS.find((m) => m.id === order.payment_method)?.label ?? order.payment_method;
  const waMessage = `Halo Titip Teyvat, saya sudah membuat pesanan ${order.code} (UID ${order.game_uid}). Mohon info langkah selanjutnya.`;
  const products = await Promise.all(order.items.map((it) => (it.product_id ? getProductById(it.product_id) : null)));

  return (
    <>
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Riwayat pesanan', href: '/pesanan' }, { label: order.code }]} />
      <div className="shop-container py-8">
        {isNew && <ClearCart />}

        {isNew ? (
          <div className="mb-8 rounded-lg border border-emerald-200 bg-emerald-50 p-6">
            <h1 className="flex items-center gap-2 text-2xl font-bold text-emerald-800">
              <CheckIcon className="h-7 w-7" /> Pesananmu sudah dibuat
            </h1>
            <p className="mt-1 text-emerald-900">Referensi pesanan: <strong>{order.code}</strong>. Selesaikan pembayaran agar pesananmu diproses.</p>
          </div>
        ) : (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h1 className="page-title">Pesanan {order.code}</h1>
            <StatusBadge status={order.status} />
          </div>
        )}

        <div className="card mb-8 p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-gray-600">Dibuat {formatDate(order.created_at)}</p>
            {isNew && <StatusBadge status={order.status} />}
          </div>
          <OrderTimeline status={order.status} />
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-8">
            <section className="card" aria-labelledby="rincian">
              <h2 id="rincian" className="border-b border-gray-200 px-5 py-4 text-lg font-bold text-gray-900">Rincian pesanan</h2>
              <ul className="divide-y divide-gray-100 px-5">
                {order.items.map((it, i) => (
                  <li key={it.id} className="flex items-center gap-4 py-4">
                    {products[i] && (
                      <Image src={`/images/produk/${products[i].service}.png`} alt="" width={64} height={64} className="h-14 w-14 flex-none rounded border border-gray-200 object-cover" />
                    )}
                    <div className="min-w-0 flex-1 text-sm">
                      <p className="font-semibold text-gray-900">{it.name}</p>
                      <p className="text-gray-500">{rupiah(it.unit_price)} × {it.qty}</p>
                    </div>
                    <p className="text-sm font-bold text-gray-900">{rupiah(it.unit_price * it.qty)}</p>
                  </li>
                ))}
              </ul>
              <dl className="border-t border-gray-200 px-5 py-4 text-sm">
                <Row k="Subtotal" v={rupiah(order.total)} />
                <Row k="Biaya layanan" v="Gratis" />
                <div className="mt-2 border-t border-gray-200 pt-2 text-base"><Row k="Total" v={rupiah(order.total)} strong /></div>
              </dl>
            </section>

            <section className="card" aria-labelledby="akun-game">
              <h2 id="akun-game" className="border-b border-gray-200 px-5 py-4 text-lg font-bold text-gray-900">Data akun game</h2>
              <dl className="grid gap-4 p-5 text-sm sm:grid-cols-2">
                <div><dt className="text-gray-500">UID</dt><dd className="font-medium text-gray-900">{order.game_uid}</dd></div>
                <div><dt className="text-gray-500">Server</dt><dd className="font-medium text-gray-900">{order.game_server}</dd></div>
                <div><dt className="text-gray-500">Nama karakter</dt><dd className="font-medium text-gray-900">{order.nickname || '-'}</dd></div>
                <div><dt className="text-gray-500">Metode pembayaran</dt><dd className="font-medium text-gray-900">{methodLabel}</dd></div>
                {order.notes && (
                  <div className="sm:col-span-2"><dt className="text-gray-500">Catatan</dt><dd className="whitespace-pre-line font-medium text-gray-900">{order.notes}</dd></div>
                )}
              </dl>
            </section>
          </div>

          <aside className="space-y-6">
            {order.status === 'menunggu_pembayaran' && (
              <section className="card border-primary" aria-labelledby="bayar">
                <h2 id="bayar" className="border-b border-gray-200 px-5 py-4 text-lg font-bold text-gray-900">Pembayaran</h2>
                <div className="space-y-5 p-5">
                  <PaymentInstruction method={order.payment_method} total={order.total} />
                  <a href={waLink(waMessage)} target="_blank" rel="noopener noreferrer" className="btn-outline w-full">Kirim bukti bayar via WhatsApp</a>

                  {payment.demo && (
                    <form action={simulatePaymentAction} className="space-y-2 border-t border-gray-200 pt-5">
                      <input type="hidden" name="orderId" value={order.id} />
                      <button type="submit" className="btn-primary w-full">Simulasikan pembayaran berhasil</button>
                      <p className="text-xs leading-relaxed text-gray-500">Mode demo: tombol ini menandai pesanan sebagai sudah dibayar tanpa payment gateway sungguhan.</p>
                    </form>
                  )}

                  <form action={cancelOrderAction}>
                    <input type="hidden" name="orderId" value={order.id} />
                    <button type="submit" className="w-full text-sm text-gray-500 hover:text-red-600">Batalkan pesanan</button>
                  </form>
                </div>
              </section>
            )}

            {order.status === 'dibayar' && (
              <section className="card p-5">
                <h2 className="text-lg font-bold text-gray-900">Langkah berikutnya</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">Pembayaran tercatat. Hubungi admin untuk menyerahkan detail login akun dan menentukan jadwal pengerjaan.</p>
                <a href={waLink(waMessage)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 w-full">Hubungi admin</a>
              </section>
            )}

            <Link href="/pesanan" className="block text-center text-sm font-semibold text-primary hover:underline">Kembali ke riwayat pesanan</Link>
          </aside>
        </div>
      </div>
    </>
  );
}
