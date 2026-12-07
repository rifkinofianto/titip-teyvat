'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/components/CartProvider';
import { rupiah } from '@/lib/format';
import { TrashIcon } from '@/components/icons';

export default function CartView() {
  const { items, ready, setQty, remove, total, count } = useCart();

  if (!ready) return <p className="text-gray-500">Memuat keranjang...</p>;

  if (items.length === 0) {
    return (
      <div className="card p-10 text-center">
        <p className="text-lg font-semibold text-gray-900">Keranjangmu masih kosong.</p>
        <p className="mt-1 text-gray-600">Pilih paket layanan dulu, lalu kembali ke sini untuk checkout.</p>
        <Link href="/layanan" className="btn-primary mt-6">Lihat semua layanan</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div className="card">
        <h2 className="border-b border-gray-200 px-5 py-4 text-lg font-bold text-gray-900">Keranjang belanja</h2>
        <ul className="divide-y divide-gray-200">
          {items.map((item) => (
            <li key={item.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
              <Link href={`/layanan/${item.slug}`} className="flex-none">
                <Image src={`/images/produk/${item.service}.png`} alt="" width={112} height={112} className="h-24 w-24 rounded-md border border-gray-200 object-cover" />
              </Link>
              <div className="min-w-0 flex-1">
                <Link href={`/layanan/${item.slug}`} className="font-semibold text-gray-900 hover:text-primary">{item.name}</Link>
                <p className="mt-1 text-sm text-gray-500">{rupiah(item.price)} {item.unit}</p>
              </div>
              <div className="flex items-center justify-between gap-5 sm:justify-end">
                <div className="inline-flex items-center rounded-md border border-gray-300">
                  <button type="button" aria-label={`Kurangi jumlah ${item.name}`} className="h-9 w-9 text-gray-700 hover:bg-gray-50" onClick={() => setQty(item.id, item.qty - 1)}>−</button>
                  <span className="w-9 text-center text-sm font-semibold">{item.qty}</span>
                  <button type="button" aria-label={`Tambah jumlah ${item.name}`} className="h-9 w-9 text-gray-700 hover:bg-gray-50" onClick={() => setQty(item.id, item.qty + 1)}>+</button>
                </div>
                <p className="w-28 text-right font-bold text-gray-900">{rupiah(item.price * item.qty)}</p>
                <button type="button" aria-label={`Hapus ${item.name}`} onClick={() => remove(item.id)} className="text-gray-400 hover:text-red-600">
                  <TrashIcon className="h-5 w-5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
        <div className="border-t border-gray-200 px-5 py-4">
          <Link href="/layanan" className="text-sm font-semibold text-primary hover:underline">‹ Lanjut belanja</Link>
        </div>
      </div>

      <aside className="card h-fit p-5 lg:sticky lg:top-32">
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between text-gray-700">
            <dt>{count} item</dt>
            <dd>{rupiah(total)}</dd>
          </div>
          <div className="flex justify-between text-gray-700">
            <dt>Biaya layanan</dt>
            <dd>Gratis</dd>
          </div>
          <div className="flex justify-between border-t border-gray-200 pt-4 text-lg font-bold text-gray-900">
            <dt>Total</dt>
            <dd>{rupiah(total)}</dd>
          </div>
        </dl>
        <Link href="/checkout" className="btn-primary mt-5 w-full !py-3">Lanjut ke checkout</Link>
      </aside>
    </div>
  );
}
