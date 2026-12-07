'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { logoutAction } from '@/lib/actions';
import { CloseIcon, MenuIcon } from '@/components/icons';

const menu = [
  { href: '/admin', label: 'Dasbor', exact: true },
  { group: 'Jual' },
  { href: '/admin/pesanan', label: 'Pesanan' },
  { group: 'Katalog' },
  { href: '/admin/produk', label: 'Produk' },
  { group: 'Pelanggan' },
  { href: '/admin/pelanggan', label: 'Pelanggan' },
  { href: '/admin/pesan', label: 'Pesan masuk' },
];

export default function AdminSidebar({ user, shopName }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav aria-label="Menu admin" className="flex-1 overflow-y-auto px-3 py-4">
      <ul className="space-y-1">
        {menu.map((m, i) =>
          m.group ? (
            <li key={`g${i}`} className="px-3 pb-1 pt-5 text-[11px] font-bold uppercase tracking-wider text-slate-400">{m.group}</li>
          ) : (
            <li key={m.href}>
              <Link
                href={m.href}
                onClick={() => setOpen(false)}
                aria-current={(m.exact ? pathname === m.href : pathname.startsWith(m.href)) ? 'page' : undefined}
                className={`block rounded-md px-3 py-2 text-sm font-medium ${(m.exact ? pathname === m.href : pathname.startsWith(m.href)) ? 'bg-primary text-white' : 'text-slate-200 hover:bg-bo-sideHover'}`}
              >
                {m.label}
              </Link>
            </li>
          )
        )}
      </ul>
    </nav>
  );

  return (
    <>
      <header className="flex h-14 items-center justify-between bg-bo-side px-4 text-white lg:hidden">
        <p className="font-bold">{shopName} · Admin</p>
        <button type="button" aria-expanded={open} aria-controls="admin-menu" aria-label={open ? 'Tutup menu' : 'Buka menu'} onClick={() => setOpen((v) => !v)} className="rounded p-1.5 hover:bg-bo-sideHover">
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </header>

      <aside id="admin-menu" className={`${open ? 'flex' : 'hidden'} flex-col bg-bo-side text-white lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-64`}>
        <div className="hidden h-16 items-center border-b border-white/10 px-5 lg:flex">
          <p className="text-lg font-bold">{shopName}</p>
          <span className="ml-2 rounded bg-primary px-1.5 py-0.5 text-[10px] font-bold uppercase">Admin</span>
        </div>
        {nav}
        <div className="border-t border-white/10 p-4 text-sm">
          <p className="truncate font-semibold">{user.name}</p>
          <p className="truncate text-xs text-slate-400">{user.email}</p>
          <div className="mt-3 flex items-center justify-between">
            <Link href="/" className="text-slate-200 hover:underline">Lihat toko</Link>
            <form action={logoutAction}><button type="submit" className="text-slate-400 hover:text-white">Keluar</button></form>
          </div>
        </div>
      </aside>
    </>
  );
}
