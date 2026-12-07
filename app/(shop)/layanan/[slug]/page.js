import Image from 'next/image';
import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/shop/Breadcrumb';
import ProductActions from '@/components/shop/ProductActions';
import ProductTabs from '@/components/shop/ProductTabs';
import ProductMiniature from '@/components/shop/ProductMiniature';
import { getProductBySlug, listProducts } from '@/lib/queries';
import { rupiah } from '@/lib/format';
import { SERVICE_OPTIONS } from '@/lib/constants';
import { reassurance, waLink } from '@/lib/site';
import { ChatIcon, ClockIcon, ShieldIcon } from '@/components/icons';

export const dynamic = 'force-dynamic';

const icons = [ChatIcon, ClockIcon, ShieldIcon];

export async function generateMetadata({ params }) {
  const p = await getProductBySlug(params.slug);
  return { title: p ? p.name : 'Layanan', description: p?.description };
}

export default async function ProdukDetail({ params }) {
  const product = await getProductBySlug(params.slug);
  if (!product || !product.active) notFound();

  const category = SERVICE_OPTIONS.find((s) => s.id === product.service)?.title ?? '';
  const features = product.features.split('\n').filter(Boolean);
  const related = (await listProducts({ service: product.service })).filter((p) => p.id !== product.id).slice(0, 4);
  const reference = `TT-${String(product.id).padStart(4, '0')}`;

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Beranda', href: '/' },
          { label: category, href: `/kategori/${product.service}` },
          { label: product.name },
        ]}
      />

      <div className="shop-container py-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            <div className="overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
              <Image src={`/images/produk/${product.service}.png`} alt={product.name} width={800} height={800} priority className="aspect-square w-full object-cover" />
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">{product.name}</h1>
            <p className="mt-4 text-3xl font-bold text-gray-900">
              {rupiah(product.price)} <span className="text-base font-normal text-gray-500">{product.unit}</span>
            </p>
            <p className="mt-1 text-sm text-gray-500">Harga final, tanpa biaya tambahan.</p>

            <p className="mt-6 leading-relaxed text-gray-700">{product.description}</p>

            <div className="mt-8">
              <ProductActions product={product} />
            </div>

            <p className="mt-4 text-sm text-gray-600">
              Masih ragu soal target atau jadwal?{' '}
              <a href={waLink(`Halo Titip Teyvat, saya mau tanya soal layanan ${product.name}.`)} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
                Tanya admin lewat WhatsApp
              </a>
            </p>

            <ul className="mt-8 space-y-4 border-t border-gray-200 pt-6">
              {reassurance.map((r, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <li key={r.title} className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-6 w-6 flex-none text-primary" />
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{r.title}</p>
                      <p className="text-sm text-gray-600">{r.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <ProductTabs
          description={product.description}
          features={features}
          details={[
            ['Referensi', reference],
            ['Kategori', category],
            ['Satuan', product.unit],
            ['Ketersediaan', 'Tersedia'],
          ]}
        />

        {related.length > 0 && (
          <section aria-labelledby="terkait" className="mt-14">
            <h2 id="terkait" className="section-title">Produk lain di kategori yang sama</h2>
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
              {related.map((p) => (
                <ProductMiniature key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
