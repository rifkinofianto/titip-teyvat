'use client';

import { useFormState } from 'react-dom';
import Link from 'next/link';
import SubmitButton from '@/components/SubmitButton';
import { saveProductAction } from '@/lib/actions';
import { SERVICE_OPTIONS } from '@/lib/constants';

export default function ProductForm({ product }) {
  const [state, formAction] = useFormState(saveProductAction, null);
  const p = product ?? { name: '', service: 'daily', description: '', features: '', price: '', unit: 'per paket', active: 1 };

  return (
    <form action={formAction} className="max-w-2xl space-y-5 rounded-lg border border-gray-200 bg-white p-6 sm:p-8">
      {product && <input type="hidden" name="id" value={product.id} />}
      {state?.error && <p role="alert" className="alert-error">{state.error}</p>}

      <div>
        <label htmlFor="name" className="label">Nama produk</label>
        <input id="name" name="name" required maxLength={80} defaultValue={p.name} className="input" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className="label">Kategori</label>
          <select id="service" name="service" defaultValue={p.service} className="input">
            {SERVICE_OPTIONS.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="unit" className="label">Satuan</label>
          <input id="unit" name="unit" maxLength={30} defaultValue={p.unit} className="input" placeholder="per paket" />
        </div>
      </div>

      <div>
        <label htmlFor="price" className="label">Harga (Rupiah)</label>
        <input id="price" name="price" type="number" min={0} step={1000} required defaultValue={p.price} className="input" />
      </div>

      <div>
        <label htmlFor="description" className="label">Deskripsi singkat</label>
        <textarea id="description" name="description" rows={3} maxLength={400} defaultValue={p.description} className="input" />
      </div>

      <div>
        <label htmlFor="features" className="label">Yang didapat (satu poin per baris)</label>
        <textarea id="features" name="features" rows={4} defaultValue={p.features} className="input" />
      </div>

      <label className="flex items-center gap-3 text-sm text-gray-700">
        <input type="checkbox" name="active" defaultChecked={!!p.active} className="h-4 w-4 accent-[#3b3fb5]" />
        Tampilkan di toko
      </label>

      <div className="flex gap-3 pt-2">
        <SubmitButton className="btn-primary" pendingText="Menyimpan...">Simpan produk</SubmitButton>
        <Link href="/admin/produk" className="btn-light">Batal</Link>
      </div>
    </form>
  );
}
