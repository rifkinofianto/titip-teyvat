import Link from 'next/link';
import Image from 'next/image';
import PageHeader from '@/components/admin/PageHeader';
import { listProducts } from '@/lib/queries';
import { toggleProductAction } from '@/lib/actions';
import { rupiah } from '@/lib/format';
import { SERVICE_OPTIONS } from '@/lib/constants';

export default async function AdminProduk() {
  const products = await listProducts({ includeInactive: true });

  return (
    <>
      <PageHeader title="Produk" subtitle={`${products.length} produk`} action={<Link href="/admin/produk/baru" className="btn-primary">Tambah produk baru</Link>} />

      <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th scope="col" className="px-5 py-3 font-medium">ID</th>
              <th scope="col" className="px-5 py-3 font-medium">Produk</th>
              <th scope="col" className="px-5 py-3 font-medium">Kategori</th>
              <th scope="col" className="px-5 py-3 text-right font-medium">Harga</th>
              <th scope="col" className="px-5 py-3 font-medium">Status</th>
              <th scope="col" className="px-5 py-3 text-right font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-5 py-3 text-gray-400">{p.id}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <Image src={`/images/produk/${p.service}.png`} alt="" width={40} height={40} className="h-10 w-10 rounded border border-gray-200 object-cover" />
                    <span className="font-semibold text-gray-900">{p.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-gray-500">{SERVICE_OPTIONS.find((s) => s.id === p.service)?.title}</td>
                <td className="px-5 py-3 text-right font-medium text-gray-900">{rupiah(p.price)} <span className="text-gray-400">{p.unit}</span></td>
                <td className="px-5 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${p.active ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-600'}`}>{p.active ? 'Aktif' : 'Nonaktif'}</span></td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-4">
                    <Link href={`/admin/produk/${p.id}`} className="font-semibold text-primary hover:underline">Ubah</Link>
                    <form action={toggleProductAction}>
                      <input type="hidden" name="id" value={p.id} />
                      <button type="submit" className="text-gray-500 hover:text-gray-900">{p.active ? 'Nonaktifkan' : 'Aktifkan'}</button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
