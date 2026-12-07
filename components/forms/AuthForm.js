'use client';

import { useFormState } from 'react-dom';
import Link from 'next/link';
import SubmitButton from '@/components/SubmitButton';
import { loginAction, registerAction } from '@/lib/actions';

export default function AuthForm({ mode, next = '/' }) {
  const isRegister = mode === 'register';
  const [state, formAction] = useFormState(isRegister ? registerAction : loginAction, null);

  return (
    <div className="mx-auto w-full max-w-md">
      <form action={formAction} className="card space-y-5 p-6 sm:p-8" noValidate>
        <h1 className="text-2xl font-bold text-gray-900">{isRegister ? 'Buat akun' : 'Masuk ke akunmu'}</h1>
        <input type="hidden" name="next" value={next} />

        {state?.error && <p role="alert" className="alert-error">{state.error}</p>}

        {isRegister && (
          <div>
            <label htmlFor="name" className="label">Nama</label>
            <input id="name" name="name" type="text" autoComplete="name" required className="input" />
          </div>
        )}

        <div>
          <label htmlFor="email" className="label">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required className="input" />
        </div>

        <div>
          <label htmlFor="password" className="label">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            required
            minLength={isRegister ? 8 : undefined}
            className="input"
          />
          {isRegister && <p className="mt-1.5 text-xs text-gray-500">Minimal 8 karakter.</p>}
        </div>

        {isRegister && (
          <label className="flex items-start gap-3 text-sm text-gray-700">
            <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[#3b3fb5]" />
            <span>
              Saya menyetujui{' '}
              <Link href="/halaman/syarat-ketentuan" target="_blank" className="font-semibold text-primary hover:underline">
                syarat dan ketentuan
              </Link>
              .
            </span>
          </label>
        )}

        <SubmitButton pendingText={isRegister ? 'Membuat akun...' : 'Masuk...'} className="btn-primary w-full !py-3">
          {isRegister ? 'Simpan' : 'Masuk'}
        </SubmitButton>
      </form>

      <p className="mt-5 text-center text-sm text-gray-600">
        {isRegister ? (
          <>
            Sudah punya akun?{' '}
            <Link href={`/masuk?next=${encodeURIComponent(next)}`} className="font-semibold text-primary hover:underline">Masuk di sini</Link>
          </>
        ) : (
          <>
            Belum punya akun?{' '}
            <Link href={`/daftar?next=${encodeURIComponent(next)}`} className="font-semibold text-primary hover:underline">Buat akun di sini</Link>
          </>
        )}
      </p>
    </div>
  );
}
