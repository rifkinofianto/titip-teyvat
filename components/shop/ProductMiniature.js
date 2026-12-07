import Link from 'next/link';
import Image from 'next/image';
import { rupiah } from '@/lib/format';
import { SERVICE_OPTIONS } from '@/lib/constants';

const NEW_DAYS = 30;

export default function ProductMiniature({ product }) {
  const category = SERVICE_OPTIONS.find((s) => s.id === product.service)?.title ?? '';
  const isNew = Date.now() - Number(product.created_at) < NEW_DAYS * 86400000;

  return (
    <article className="group flex h-full flex-col">
      <Link href={`/layanan/${product.slug}`} className="relative block overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
        <Image
          src={`/images/produk/${product.service}.png`}
          alt={product.name}
          width={800}
          height={800}
          sizes="(min-width:1280px) 22vw, (min-width:768px) 30vw, 50vw"
          className="aspect-square w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        {isNew && (
          <span className="absolute left-3 top-3 rounded bg-accent px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-white">
            Baru
          </span>
        )}
      </Link>

      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-xs text-gray-500">{category}</p>
        <h3 className="mt-0.5 text-[15px] font-semibold leading-snug text-gray-900">
          <Link href={`/layanan/${product.slug}`} className="hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-base font-bold text-gray-900">
          {rupiah(product.price)} <span className="text-xs font-normal text-gray-500">{product.unit}</span>
        </p>
      </div>
    </article>
  );
}
