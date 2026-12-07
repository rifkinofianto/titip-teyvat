import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-bold text-gray-900">Halaman tidak ditemukan</h1>
      <p className="mt-3 text-gray-600">Alamat yang kamu buka tidak ada atau sudah dipindahkan.</p>
      <Link href="/" className="btn-primary mt-8">
        Kembali ke beranda
      </Link>
    </div>
  );
}
