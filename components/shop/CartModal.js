'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/components/CartProvider';
import { rupiah } from '@/lib/format';
import { CheckIcon, CloseIcon } from '@/components/icons';

// Jendela "Produk berhasil ditambahkan ke keranjang" (setara modal blockcart PrestaShop).
export default function CartModal() {
  const { lastAdded, dismissLastAdded, count, total } = useCart();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!lastAdded) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && dismissLastAdded();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lastAdded, dismissLastAdded]);

  if (!lastAdded) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="cart-modal-title">
      <button type="button" aria-label="Tutup" tabIndex={-1} className="absolute inset-0 bg-gray-900/50" onClick={dismissLastAdded} />
      <div className="relative w-full max-w-3xl overflow-hidden rounded-lg bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 id="cart-modal-title" className="flex items-center gap-2 text-lg font-bold text-emerald-700">
            <CheckIcon className="h-5 w-5" /> Produk berhasil ditambahkan ke keranjang
          </h2>
          <button ref={closeRef} type="button" onClick={dismissLastAdded} aria-label="Tutup jendela" className="rounded p-1 text-gray-500 hover:bg-gray-100">
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-6 p-6 md:grid-cols-2">
          <div className="flex gap-4">
            <Image src={`/images/produk/${lastAdded.service}.png`} alt="" width={120} height={120} className="h-24 w-24 flex-none rounded-md border border-gray-200 object-cover" />
            <div>
              <p className="font-semibold text-gray-900">{lastAdded.name}</p>
              <p className="mt-1 font-bold text-gray-900">{rupiah(lastAdded.price)}</p>
              <p className="text-sm text-gray-500">Jumlah: {lastAdded.qty}</p>
            </div>
          </div>

          <div className="rounded-md bg-gray-50 p-4 text-sm">
            <p className="font-semibold text-gray-900">Ada {count} item di keranjangmu.</p>
            <dl className="mt-3 space-y-1.5 text-gray-700">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{rupiah(total)}</dd></div>
              <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-bold text-gray-900"><dt>Total</dt><dd>{rupiah(total)}</dd></div>
            </dl>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4 sm:flex-row sm:justify-end">
          <button type="button" onClick={dismissLastAdded} className="btn-light">Lanjut belanja</button>
          <Link href="/keranjang" onClick={dismissLastAdded} className="btn-primary">Lanjut ke keranjang</Link>
        </div>
      </div>
    </div>
  );
}
