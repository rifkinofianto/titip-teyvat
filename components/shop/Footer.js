import Link from 'next/link';
import Image from 'next/image';
import NewsletterForm from '@/components/forms/NewsletterForm';
import { footerColumns, site } from '@/lib/site';
import { MailIcon, PhoneIcon, PinIcon } from '@/components/icons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-gray-200 bg-gray-50">
      {/* Newsletter */}
      <div className="border-b border-gray-200 bg-white">
        <div className="shop-container flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Dapatkan kabar promo dan paket terbaru</h2>
            <p className="text-sm text-gray-600">Masukkan emailmu untuk menerima info layanan baru.</p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      <div className="shop-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-sm font-bold uppercase tracking-wide text-gray-900">{col.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href} className="text-gray-600 hover:text-primary hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-gray-900">Informasi toko</h2>
          <Image src="/images/logo-light@2x.png" alt={site.name} width={298} height={80} className="mt-4 h-9 w-auto" />
          <ul className="mt-4 space-y-2.5 text-sm text-gray-600">
            <li className="flex gap-2"><PinIcon className="mt-0.5 h-4 w-4 flex-none" /> {site.address}</li>
            <li className="flex gap-2"><MailIcon className="mt-0.5 h-4 w-4 flex-none" /> <a href={`mailto:${site.email}`} className="hover:text-primary">{site.email}</a></li>
            <li className="flex gap-2"><PhoneIcon className="mt-0.5 h-4 w-4 flex-none" /> <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary">{site.whatsappDisplay}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-200">
        <div className="shop-container py-5 text-xs leading-relaxed text-gray-500">
          <p>
            Titip Teyvat adalah layanan independen dan tidak berafiliasi dengan, didukung, atau disponsori oleh HoYoverse.
            Genshin Impact dan nama-nama terkait adalah merek dagang milik pemiliknya masing-masing.
          </p>
          <p className="mt-2">© {year} {site.name}. Seluruh hak dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
