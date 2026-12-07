import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/admin/PageHeader';
import ProductForm from '@/components/forms/ProductForm';
import { getProductById } from '@/lib/queries';

export default async function AdminProdukForm({ params }) {
  const isNew = params.id === 'baru';
  const product = isNew ? null : await getProductById(Number(params.id));
  if (!isNew && !product) notFound();

  return (
    <>
      <Link href="/admin/produk" className="text-sm text-gray-500 hover:text-primary">‹ Semua produk</Link>
      <div className="mt-2"><PageHeader title={isNew ? 'Tambah produk baru' : `Ubah ${product.name}`} /></div>
      <ProductForm product={product} />
    </>
  );
}
