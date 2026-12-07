import Link from 'next/link';
import { ChevronRightIcon } from '@/components/icons';

export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-gray-100 bg-gray-50">
      <ol className="shop-container flex flex-wrap items-center gap-1.5 py-3 text-sm text-gray-500">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              {item.href && !last ? (
                <Link href={item.href} className="hover:text-primary hover:underline">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className={last ? 'font-medium text-gray-800' : ''}>
                  {item.label}
                </span>
              )}
              {!last && <ChevronRightIcon className="h-3.5 w-3.5 text-gray-400" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
