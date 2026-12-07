'use client';

import { useEffect } from 'react';
import { useCart } from '@/components/CartProvider';

// Mengosongkan keranjang setelah pesanan berhasil dibuat.
export default function ClearCart() {
  const { clear, ready, dismissLastAdded } = useCart();
  useEffect(() => {
    if (ready) {
      clear();
      dismissLastAdded();
    }
  }, [ready, clear, dismissLastAdded]);
  return null;
}
