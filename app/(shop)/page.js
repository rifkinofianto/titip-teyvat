import Link from 'next/link';
import Image from 'next/image';
import ImageSlider from '@/components/shop/ImageSlider';
import ProductMiniature from '@/components/shop/ProductMiniature';
import { listProducts, listNewestProducts, categoryCounts } from '@/lib/queries';
import { reassurance, services, site, slides } from '@/lib/site';
import { ChatIcon, ClockIcon, ShieldIcon } from '@/components/icons';

export const dynamic = 'force-dynamic';

const reassuranceIcons = [ChatIcon, ClockIcon, ShieldIcon];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  description: site.description,
  url: site.url,
  areaServed: 'ID',
  serviceType: 'Joki dan perawatan akun game',
};

export default async function Home() {
  const [popular, newest, counts] = await Promise.all([listProducts({ limit: 8 }), listNewestProducts(4), categoryCounts()]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="shop-container pt-6">
        <ImageSlider slides={slides} />
      </div>

      {/* Blok keunggulan */}
      <section aria-label="Keunggulan" className="shop-container mt-8">
        <ul className="grid divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
          {reassurance.map((r, i) => {
            const Icon = reassuranceIcons[i % reassuranceIcons.length];
            return (
              <li key={r.title} className="flex items-start gap-4 p-5">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-primary-soft text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="font-semibold text-gray-900">{r.title}</h2>
                  <p className="mt-0.5 text-sm text-gray-600">{r.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Layanan populer */}
      <section aria-labelledby="populer" className="shop-container mt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 id="populer" className="section-title">Layanan populer</h2>
          <Link href="/layanan" className="text-sm font-semibold text-primary hover:underline">Semua layanan</Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {popular.map((p) => (
            <ProductMiniature key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Peringatan penting */}
      <section aria-label="Informasi penting" className="shop-container mt-14">
        <div className="alert-info flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <strong>Perlu diketahui:</strong> joki melanggar ketentuan layanan HoYoverse dan akun berisiko terkena sanksi.
            Kami tidak menjanjikan akun bebas risiko.
          </p>
          <Link href="/halaman/risiko-dan-keamanan" className="flex-none font-semibold underline">Baca selengkapnya</Link>
        </div>
      </section>

      {/* Belanja per kategori */}
      <section aria-labelledby="per-kategori" className="shop-container mt-14">
        <h2 id="per-kategori" className="section-title">Belanja per kategori</h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {services.map((s) => (
            <li key={s.id}>
              <Link href={`/kategori/${s.id}`} className="group block overflow-hidden rounded-lg border border-gray-200 bg-white transition hover:border-primary hover:shadow-md">
                <Image src={`/images/produk/${s.id}.png`} alt="" width={400} height={400} className="aspect-square w-full object-cover" />
                <div className="p-3">
                  <h3 className="text-sm font-semibold leading-snug text-gray-900 group-hover:text-primary">{s.title}</h3>
                  <p className="text-xs text-gray-500">{counts[s.id] ?? 0} produk</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Produk baru */}
      <section aria-labelledby="baru" className="shop-container mt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 id="baru" className="section-title">Layanan terbaru</h2>
          <Link href="/layanan?urut=terbaru" className="text-sm font-semibold text-primary hover:underline">Lihat semua</Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {newest.map((p) => (
            <ProductMiniature key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
