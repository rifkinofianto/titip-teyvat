import Link from 'next/link';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons';

export default function Pagination({ page, pages, hrefFor }) {
  if (pages <= 1) return null;
  const numbers = Array.from({ length: pages }, (_, i) => i + 1);
  const item = 'flex h-10 min-w-10 items-center justify-center rounded-md border px-3 text-sm font-medium';

  return (
    <nav aria-label="Halaman produk" className="mt-10 flex items-center justify-center gap-2">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} className={`${item} border-gray-300 hover:bg-gray-50`} aria-label="Halaman sebelumnya">
          <ChevronLeftIcon className="h-4 w-4" />
        </Link>
      ) : null}
      {numbers.map((n) =>
        n === page ? (
          <span key={n} aria-current="page" className={`${item} border-primary bg-primary text-white`}>
            {n}
          </span>
        ) : (
          <Link key={n} href={hrefFor(n)} className={`${item} border-gray-300 hover:bg-gray-50`}>
            {n}
          </Link>
        )
      )}
      {page < pages ? (
        <Link href={hrefFor(page + 1)} className={`${item} border-gray-300 hover:bg-gray-50`} aria-label="Halaman berikutnya">
          <ChevronRightIcon className="h-4 w-4" />
        </Link>
      ) : null}
    </nav>
  );
}
