'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { logoutAction } from '@/lib/actions';
import { useCart } from '@/components/CartProvider';
import { CartIcon, CloseIcon, MailIcon, MenuIcon, PhoneIcon, SearchIcon, UserIcon } from '@/components/icons';

function SearchBox({ idSuffix }) {
  return (
    <form action="/layanan" method="get" role="search" className="flex w-full">
      <label htmlFor={`cari-${idSuffix}`} className="sr-only">
        Cari layanan
      </label>
      <input
        id={`cari-${idSuffix}`}
        name="q"
        type="search"
        placeholder="Cari layanan..."
        className="w-full rounded-l-md border border-r-0 border-gray-300 bg-white px-4 py-2.5 text-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
      <button type="submit" aria-label="Cari" className="rounded-r-md bg-primary px-4 text-white hover:bg-primary-dark">
        <SearchIcon className="h-5 w-5" />
      </button>
    </form>
  );
}

function CartButton() {
  const { count, total } = useCart();
  return (
    <Link
      href="/keranjang"
      aria-label={`Keranjang, ${count} item`}
      className="flex items-center gap-2 rounded-md px-2 py-1.5 text-gray-800 hover:text-primary"
    >
      <span className="relative">
        <CartIcon className="h-7 w-7" />
        <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-white">
          {count}
        </span>
      </span>
      <span className="hidden text-sm font-medium xl:inline">Keranjang</span>
    </Link>
  );
}

export default function Header({ user, categories, shop }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* Lapis 1: bar atas */}
      <div className="hidden border-b border-gray-200 bg-gray-50 text-[13px] text-gray-600 md:block">
        <div className="shop-container flex h-9 items-center justify-between">
          <div className="flex items-center gap-5">
            <a href={`https://wa.me/${shop.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary">
              <PhoneIcon className="h-4 w-4" /> {shop.whatsappDisplay}
            </a>
            <a href={`mailto:${shop.email}`} className="flex items-center gap-1.5 hover:text-primary">
              <MailIcon className="h-4 w-4" /> {shop.email}
            </a>
          </div>
          <p>Mata uang: IDR (Rp)</p>
        </div>
      </div>

      {/* Lapis 2: logo, pencarian, akun, keranjang */}
      <div className="border-b border-gray-200">
        <div className="shop-container flex h-[72px] items-center gap-4 lg:gap-8">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gray-300 text-gray-700 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>

          <Link href="/" className="flex-none" aria-label={`${shop.name}, ke beranda`}>
            <Image src="/images/logo-light@2x.png" alt={shop.name} width={298} height={80} priority className="h-9 w-auto sm:h-10" />
          </Link>

          <div className="hidden max-w-xl flex-1 md:block">
            <SearchBox idSuffix="d" />
          </div>

          <div className="ml-auto flex items-center gap-1 sm:gap-3">
            {user ? (
              <div className="group relative">
                <Link href="/akun" className="flex items-center gap-2 rounded-md px-2 py-1.5 text-gray-800 hover:text-primary">
                  <UserIcon className="h-6 w-6" />
                  <span className="hidden max-w-[120px] truncate text-sm font-medium xl:inline">{user.name}</span>
                </Link>
                <div className="invisible absolute right-0 top-full z-50 w-52 pt-1 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="overflow-hidden rounded-md border border-gray-200 bg-white py-1 text-sm shadow-lg">
                    <li><Link href="/akun" className="block px-4 py-2 hover:bg-gray-50">Akun saya</Link></li>
                    <li><Link href="/pesanan" className="block px-4 py-2 hover:bg-gray-50">Pesanan</Link></li>
                    {user.role === 'admin' && (
                      <li><Link href="/admin" className="block px-4 py-2 hover:bg-gray-50">Panel admin</Link></li>
                    )}
                    <li>
                      <form action={logoutAction}>
                        <button type="submit" className="block w-full px-4 py-2 text-left text-gray-600 hover:bg-gray-50">Keluar</button>
                      </form>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <Link href="/masuk" className="flex items-center gap-2 rounded-md px-2 py-1.5 text-gray-800 hover:text-primary">
                <UserIcon className="h-6 w-6" />
                <span className="hidden text-sm font-medium sm:inline">Masuk</span>
              </Link>
            )}
            <CartButton />
          </div>
        </div>

        <div className="shop-container pb-3 md:hidden">
          <SearchBox idSuffix="m" />
        </div>
      </div>

      {/* Lapis 3: menu kategori (desktop) */}
      <nav aria-label="Kategori" className="hidden border-b border-gray-200 bg-white lg:block">
        <ul className="shop-container flex items-center gap-1">
          <li>
            <Link href="/" className="block px-3 py-3 text-sm font-semibold text-gray-800 hover:text-primary">Beranda</Link>
          </li>
          {categories.map((c) => (
            <li key={c.id}>
              <Link href={`/kategori/${c.id}`} className="block px-3 py-3 text-sm font-semibold text-gray-800 hover:text-primary">
                {c.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Menu mobile */}
      {open && (
        <nav id="menu-mobile" aria-label="Menu" className="border-b border-gray-200 bg-white lg:hidden">
          <ul className="shop-container divide-y divide-gray-100 py-2">
            <li><Link href="/" onClick={close} className="block py-3 font-medium">Beranda</Link></li>
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/kategori/${c.id}`} onClick={close} className="block py-3 font-medium">{c.title}</Link>
              </li>
            ))}
            <li><Link href="/kontak" onClick={close} className="block py-3 font-medium">Hubungi kami</Link></li>
            {user && (
              <li>
                <form action={logoutAction}>
                  <button type="submit" className="block w-full py-3 text-left font-medium text-gray-600">Keluar ({user.name})</button>
                </form>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
