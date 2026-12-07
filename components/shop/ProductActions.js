'use client';

import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import { CartIcon } from '@/components/icons';

export default function ProductActions({ product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="inline-flex items-center rounded-md border border-gray-300">
        <button type="button" aria-label="Kurangi jumlah" className="h-11 w-11 text-lg text-gray-700 hover:bg-gray-50" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
        <input
          aria-label="Jumlah"
          inputMode="numeric"
          value={qty}
          onChange={(e) => setQty(Math.max(1, Math.min(20, Number(e.target.value.replace(/\D/g, '')) || 1)))}
          className="h-11 w-12 border-x border-gray-300 text-center text-sm font-semibold focus:outline-none"
        />
        <button type="button" aria-label="Tambah jumlah" className="h-11 w-11 text-lg text-gray-700 hover:bg-gray-50" onClick={() => setQty((q) => Math.min(20, q + 1))}>+</button>
      </div>
      <button
        type="button"
        className="btn-primary !px-7 !py-3"
        onClick={() =>
          add(
            { id: product.id, slug: product.slug, name: product.name, price: product.price, unit: product.unit, service: product.service },
            qty
          )
        }
      >
        <CartIcon className="h-5 w-5" /> Tambah ke keranjang
      </button>
    </div>
  );
}
