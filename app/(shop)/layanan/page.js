import Breadcrumb from '@/components/shop/Breadcrumb';
import Listing from '@/components/shop/Listing';

export const metadata = { title: 'Semua layanan' };
export const dynamic = 'force-dynamic';

export default function LayananPage({ searchParams }) {
  return (
    <>
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Semua layanan' }]} />
      <Listing
        base="/layanan"
        searchParams={searchParams}
        heading="Semua layanan"
        description="Pilih paket joki atau rawat akun yang kamu butuhkan, lalu tambahkan ke keranjang."
      />
    </>
  );
}
