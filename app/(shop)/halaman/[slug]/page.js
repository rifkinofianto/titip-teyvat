import { notFound } from 'next/navigation';
import Link from 'next/link';
import Breadcrumb from '@/components/shop/Breadcrumb';
import { cmsPages, faqs, notices, steps } from '@/lib/site';
import { ChevronIcon } from '@/components/icons';

export function generateMetadata({ params }) {
  const page = cmsPages[params.slug];
  return { title: page ? page.title : 'Halaman' };
}

export default function CmsPage({ params }) {
  const page = cmsPages[params.slug];
  if (!page) notFound();

  return (
    <>
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: page.title }]} />
      <div className="shop-container py-8">
        <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
          <aside aria-label="Halaman informasi">
            <h2 className="border-b border-gray-200 pb-2 text-sm font-bold uppercase tracking-wide text-gray-900">Informasi</h2>
            <ul className="mt-3 space-y-0.5">
              {Object.entries(cmsPages).map(([slug, p]) => (
                <li key={slug}>
                  <Link href={`/halaman/${slug}`} className={`block rounded px-2 py-1.5 text-sm ${slug === params.slug ? 'font-semibold text-primary' : 'text-gray-700 hover:text-primary'}`}>
                    {p.title}
                  </Link>
                </li>
              ))}
              <li><Link href="/kontak" className="block rounded px-2 py-1.5 text-sm text-gray-700 hover:text-primary">Hubungi kami</Link></li>
            </ul>
          </aside>

          <article className="max-w-3xl">
            <h1 className="page-title">{page.title}</h1>

            {page.sections?.map((s, i) => (
              <section key={i} className="mt-6">
                {s.heading && <h2 className="text-xl font-bold text-gray-900">{s.heading}</h2>}
                {s.paragraphs?.map((p) => <p key={p} className="mt-3 leading-relaxed text-gray-700">{p}</p>)}
                {s.list && (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700">
                    {s.list.map((li) => <li key={li}>{li}</li>)}
                  </ul>
                )}
              </section>
            ))}

            {page.steps && (
              <ol className="mt-6 space-y-6">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-primary text-sm font-bold text-white">{i + 1}</span>
                    <div>
                      <h2 className="text-lg font-bold text-gray-900">{s.title}</h2>
                      <p className="mt-1 text-gray-700">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}

            {page.notices && (
              <>
                <p className="mt-4 text-gray-700">Kami lebih suka kamu memesan dengan paham risikonya daripada dengan janji yang terlalu manis.</p>
                <ul className="mt-6 space-y-5">
                  {notices.map((n) => (
                    <li key={n.title} className="rounded-lg border border-amber-200 bg-amber-50 p-5">
                      <h2 className="font-bold text-amber-900">{n.title}</h2>
                      <p className="mt-1 text-amber-900/90">{n.body}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {page.faqs && (
              <div className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
                {faqs.map((f) => (
                  <details key={f.q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <ChevronIcon className="h-5 w-5 flex-none text-gray-500 transition group-open:rotate-180" />
                    </summary>
                    <p className="mt-2 leading-relaxed text-gray-700">{f.a}</p>
                  </details>
                ))}
              </div>
            )}
          </article>
        </div>
      </div>
    </>
  );
}
