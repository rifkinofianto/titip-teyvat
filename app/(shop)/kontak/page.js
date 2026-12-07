import Breadcrumb from '@/components/shop/Breadcrumb';
import ContactForm from '@/components/forms/ContactForm';
import { site, waLink } from '@/lib/site';
import { MailIcon, PhoneIcon, PinIcon } from '@/components/icons';

export const metadata = { title: 'Hubungi kami' };

export default function KontakPage() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Hubungi kami' }]} />
      <div className="shop-container py-8">
        <h1 className="page-title">Hubungi kami</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-[380px_1fr]">
          <aside className="card h-fit p-6">
            <h2 className="text-lg font-bold text-gray-900">{site.name}</h2>
            <ul className="mt-4 space-y-4 text-sm text-gray-700">
              <li className="flex gap-3"><PinIcon className="mt-0.5 h-5 w-5 flex-none text-primary" /> {site.address}</li>
              <li className="flex gap-3"><MailIcon className="mt-0.5 h-5 w-5 flex-none text-primary" /> <a href={`mailto:${site.email}`} className="hover:text-primary">{site.email}</a></li>
              <li className="flex gap-3"><PhoneIcon className="mt-0.5 h-5 w-5 flex-none text-primary" /> {site.whatsappDisplay}</li>
            </ul>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6 w-full">Chat via WhatsApp</a>
          </aside>
          <ContactForm />
        </div>
      </div>
    </>
  );
}
