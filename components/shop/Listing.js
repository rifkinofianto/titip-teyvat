import Link from 'next/link';
import ProductMiniature from '@/components/shop/ProductMiniature';
import Pagination from '@/components/shop/Pagination';
import { listProductsPaged, categoryCounts } from '@/lib/queries';
import { PRICE_RANGES, SERVICE_OPTIONS, SORT_OPTIONS } from '@/lib/constants';
import { FilterIcon } from '@/components/icons';

/** Susun URL dengan parameter query; parameter kosong dibuang. */
function href(base, params) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v) qs.set(k, v);
  });
  const s = qs.toString();
  return s ? `${base}?${s}` : base;
}

/**
 * Halaman daftar produk bergaya PrestaShop:
 * kolom kiri berisi kategori dan filter, kolom kanan berisi urutan, grid produk, dan pagination.
 */
export default async function Listing({ base, service, searchParams, heading, description }) {
  const q = typeof searchParams?.q === 'string' ? searchParams.q.trim().slice(0, 60) : '';
  const price = PRICE_RANGES.some((r) => r.id === searchParams?.harga) ? searchParams.harga : '';
  const sort = SORT_OPTIONS.some((s) => s.id === searchParams?.urut) ? searchParams.urut : 'relevansi';
  const page = Math.max(1, Math.floor(Number(searchParams?.halaman)) || 1);

  const [result, counts] = await Promise.all([
    listProductsPaged({ service, q, price, sort, page }),
    categoryCounts(),
  ]);

  const current = { q, harga: price, urut: sort === 'relevansi' ? '' : sort };
  const hasFilter = Boolean(price || q);
  const totalAll = Object.values(counts).reduce((a, b) => a + b, 0);

  const sidebarLink = (active) =>
    `flex items-center justify-between rounded px-2 py-1.5 text-sm ${active ? 'font-semibold text-primary' : 'text-gray-700 hover:text-primary'}`;

  return (
    <div className="shop-container py-8">
      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* ---- Kolom kiri: kategori dan filter ---- */}
        <aside aria-label="Kategori dan filter">
          <details className="group lg:hidden" open={hasFilter}>
            <summary className="btn-light w-full cursor-pointer list-none justify-between">
              <span className="inline-flex items-center gap-2">
                <FilterIcon className="h-4 w-4" /> Kategori dan filter
              </span>
            </summary>
            <div className="mt-4">
              <SidebarContent suffix="m" />
            </div>
          </details>
          <div className="hidden lg:block">
            <SidebarContent suffix="d" />
          </div>
        </aside>

        {/* ---- Kolom kanan ---- */}
        <div>
          <h1 className="page-title">{heading}</h1>
          {description && <p className="mt-2 max-w-3xl text-gray-600">{description}</p>}
          {q && (
            <p className="mt-3 text-sm text-gray-600">
              Hasil pencarian untuk <strong className="text-gray-900">“{q}”</strong>
            </p>
          )}

          <div className="mt-6 flex flex-col gap-3 border-y border-gray-200 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-600">
              {result.total === 0 ? 'Tidak ada produk.' : `Ada ${result.total} produk.`}
            </p>
            <details className="relative">
              <summary className="btn-light cursor-pointer list-none !py-2">
                Urutkan: <span className="font-normal">{SORT_OPTIONS.find((s) => s.id === sort)?.label}</span>
              </summary>
              <ul className="absolute right-0 z-20 mt-2 w-64 overflow-hidden rounded-md border border-gray-200 bg-white py-1 shadow-lg">
                {SORT_OPTIONS.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={href(base, { q, harga: price, urut: s.id === 'relevansi' ? '' : s.id })}
                      className={`block px-4 py-2 text-sm hover:bg-gray-50 ${sort === s.id ? 'font-semibold text-primary' : 'text-gray-700'}`}
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </div>

          {result.rows.length === 0 ? (
            <div className="mt-8 rounded-lg border border-dashed border-gray-300 p-10 text-center">
              <p className="text-lg font-semibold text-gray-900">Tidak ada produk yang cocok.</p>
              <p className="mt-1 text-gray-600">Coba hapus filter atau gunakan kata kunci lain.</p>
              <Link href={base} className="btn-primary mt-5">
                Hapus semua filter
              </Link>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
              {result.rows.map((p) => (
                <ProductMiniature key={p.id} product={p} />
              ))}
            </div>
          )}

          <Pagination
            page={result.page}
            pages={result.pages}
            hrefFor={(n) => href(base, { ...current, halaman: n > 1 ? String(n) : '' })}
          />
        </div>
      </div>
    </div>
  );

  function SidebarContent({ suffix }) {
    return (
      <div className="space-y-8">
        <section aria-labelledby={`side-kategori-${suffix}`}>
          <h2 id={`side-kategori-${suffix}`} className="border-b border-gray-200 pb-2 text-sm font-bold uppercase tracking-wide text-gray-900">
            Kategori
          </h2>
          <ul className="mt-3 space-y-0.5">
            <li>
              <Link href={href('/layanan', { q })} className={sidebarLink(!service)}>
                <span>Semua layanan</span>
                <span className="text-xs text-gray-400">({totalAll})</span>
              </Link>
            </li>
            {SERVICE_OPTIONS.map((s) => (
              <li key={s.id}>
                <Link href={href(`/kategori/${s.id}`, { q })} className={sidebarLink(service === s.id)}>
                  <span>{s.title}</span>
                  <span className="text-xs text-gray-400">({counts[s.id] ?? 0})</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby={`side-filter-${suffix}`}>
          <div className="flex items-center justify-between border-b border-gray-200 pb-2">
            <h2 id={`side-filter-${suffix}`} className="text-sm font-bold uppercase tracking-wide text-gray-900">
              Filter berdasarkan
            </h2>
            {hasFilter && (
              <Link href={base} className="text-xs font-medium text-primary hover:underline">
                Hapus semua
              </Link>
            )}
          </div>
          <h3 className="mt-4 text-sm font-semibold text-gray-800">Harga</h3>
          <ul className="mt-2 space-y-1">
            {PRICE_RANGES.map((r) => {
              const active = price === r.id;
              return (
                <li key={r.id}>
                  <Link
                    href={href(base, { q, urut: current.urut, harga: active ? '' : r.id })}
                    className="flex items-center gap-2.5 rounded px-2 py-1.5 text-sm text-gray-700 hover:text-primary"
                    aria-pressed={active}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-4 w-4 items-center justify-center rounded border ${active ? 'border-primary bg-primary' : 'border-gray-400'}`}
                    >
                      {active && (
                        <svg viewBox="0 0 12 12" className="h-3 w-3 text-white">
                          <path d="M2.5 6.5l2.2 2.2L9.5 3.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </span>
                    {r.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    );
  }
}
