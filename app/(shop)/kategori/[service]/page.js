import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/shop/Breadcrumb';
import Listing from '@/components/shop/Listing';
import { services } from '@/lib/site';

export const dynamic = 'force-dynamic';

export function generateMetadata({ params }) {
  const cat = services.find((s) => s.id === params.service);
  return { title: cat ? cat.title : 'Kategori' };
}

export default function KategoriPage({ params, searchParams }) {
  const cat = services.find((s) => s.id === params.service);
  if (!cat) notFound();

  return (
    <>
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Semua layanan', href: '/layanan' }, { label: cat.title }]} />
      <Listing
        base={`/kategori/${cat.id}`}
        service={cat.id}
        searchParams={searchParams}
        heading={cat.title}
        description={cat.description}
      />
    </>
  );
}
