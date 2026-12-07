'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useFormState } from 'react-dom';
import { useCart } from '@/components/CartProvider';
import SubmitButton from '@/components/SubmitButton';
import { createOrderAction, logoutAction } from '@/lib/actions';
import { GAME_SERVERS, PAYMENT_METHODS } from '@/lib/constants';
import { rupiah } from '@/lib/format';
import { CheckIcon } from '@/components/icons';

function StepHeader({ n, title, active, done, onEdit }) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4">
      <h2 className={`flex items-center gap-3 text-lg font-bold ${active || done ? 'text-gray-900' : 'text-gray-400'}`}>
        <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm ${done ? 'bg-emerald-600 text-white' : active ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>
          {done ? <CheckIcon className="h-4 w-4" /> : n}
        </span>
        {title}
      </h2>
      {done && !active && (
        <button type="button" onClick={onEdit} className="text-sm font-semibold text-primary hover:underline">
          Ubah
        </button>
      )}
    </div>
  );
}

export default function CheckoutForm({ user }) {
  const { items, ready, total } = useCart();
  const [state, formAction] = useFormState(createOrderAction, null);
  const [step, setStep] = useState(1);
  const [stepError, setStepError] = useState('');

  if (!ready) return <p className="text-gray-500">Memuat...</p>;

  if (items.length === 0) {
    return (
      <div className="card p-10 text-center">
        <p className="text-lg font-semibold text-gray-900">Tidak ada yang di-checkout.</p>
        <p className="mt-1 text-gray-600">Keranjangmu kosong. Pilih layanan dulu.</p>
        <Link href="/layanan" className="btn-primary mt-6">Lihat semua layanan</Link>
      </div>
    );
  }

  const payload = JSON.stringify(items.map((i) => ({ id: i.id, qty: i.qty })));

  function nextFromGame() {
    const uid = document.getElementById('uid')?.value.trim() ?? '';
    if (!/^\d{9,10}$/.test(uid)) {
      setStepError('UID Genshin harus berupa 9 atau 10 angka.');
      document.getElementById('uid')?.focus();
      return;
    }
    setStepError('');
    setStep(3);
  }

  return (
    <form action={formAction} className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <input type="hidden" name="items" value={payload} />

      <div className="space-y-4">
        {state?.error && <p role="alert" className="alert-error">{state.error}</p>}

        {/* Langkah 1 */}
        <section className="card" aria-labelledby="co-1">
          <div id="co-1"><StepHeader n={1} title="Informasi pribadi" active={step === 1} done={step > 1} onEdit={() => setStep(1)} /></div>
          <div hidden={step !== 1} className="border-t border-gray-200 px-5 py-5">
            <p className="text-gray-700">
              Kamu masuk sebagai <strong>{user.name}</strong> ({user.email}).
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Bukan kamu?{' '}
              <button type="submit" formAction={logoutAction} formNoValidate className="font-semibold text-primary hover:underline">
                Keluar
              </button>
            </p>
            <button type="button" className="btn-primary mt-5" onClick={() => setStep(2)}>Lanjutkan</button>
          </div>
        </section>

        {/* Langkah 2 */}
        <section className="card" aria-labelledby="co-2">
          <div id="co-2"><StepHeader n={2} title="Data akun game" active={step === 2} done={step > 2} onEdit={() => setStep(2)} /></div>
          <div hidden={step !== 2} className="space-y-5 border-t border-gray-200 px-5 py-5">
            {stepError && <p role="alert" className="alert-error">{stepError}</p>}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="uid" className="label">UID Genshin Impact</label>
                <input id="uid" name="uid" inputMode="numeric" maxLength={10} className="input" placeholder="9 atau 10 angka" />
              </div>
              <div>
                <label htmlFor="server" className="label">Server</label>
                <select id="server" name="server" className="input" defaultValue="Asia">
                  {GAME_SERVERS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="nickname" className="label">Nama karakter di game (opsional)</label>
              <input id="nickname" name="nickname" maxLength={40} className="input" placeholder="Nama Traveler" />
            </div>
            <div>
              <label htmlFor="notes" className="label">Catatan target pengerjaan (opsional)</label>
              <textarea id="notes" name="notes" rows={3} maxLength={500} className="input" placeholder="Contoh: fokus Floor 12, tim jangan pakai karakter tertentu." />
            </div>
            <p className="alert-info">Jangan tulis password game di form ini. Detail login akan diminta admin lewat WhatsApp setelah pembayaran.</p>
            <button type="button" className="btn-primary" onClick={nextFromGame}>Lanjutkan</button>
          </div>
        </section>

        {/* Langkah 3 */}
        <section className="card" aria-labelledby="co-3">
          <div id="co-3"><StepHeader n={3} title="Pembayaran" active={step === 3} done={false} onEdit={() => setStep(3)} /></div>
          <div hidden={step !== 3} className="space-y-5 border-t border-gray-200 px-5 py-5">
            <div className="space-y-3">
              {PAYMENT_METHODS.map((m, i) => (
                <label key={m.id} className="flex cursor-pointer items-start gap-3 rounded-md border border-gray-200 p-4 hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary-soft">
                  <input type="radio" name="method" value={m.id} defaultChecked={i === 0} className="mt-1 accent-[#3b3fb5]" />
                  <span>
                    <span className="block font-semibold text-gray-900">{m.label}</span>
                    <span className="block text-sm text-gray-600">{m.desc}</span>
                  </span>
                </label>
              ))}
            </div>

            <label className="flex items-start gap-3 text-sm text-gray-700">
              <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[#3b3fb5]" />
              <span>
                Saya menyetujui <Link href="/halaman/syarat-ketentuan" target="_blank" className="font-semibold text-primary hover:underline">syarat dan ketentuan</Link>{' '}
                dan memahami <Link href="/halaman/risiko-dan-keamanan" target="_blank" className="font-semibold text-primary hover:underline">risiko joki akun</Link>.
              </span>
            </label>

            <SubmitButton pendingText="Membuat pesanan..." className="btn-primary !px-8 !py-3">Buat pesanan</SubmitButton>
          </div>
        </section>
      </div>

      {/* Ringkasan */}
      <aside className="card h-fit lg:sticky lg:top-32">
        <h2 className="border-b border-gray-200 px-5 py-4 text-lg font-bold text-gray-900">{items.reduce((n, i) => n + i.qty, 0)} item</h2>
        <ul className="divide-y divide-gray-100 px-5">
          {items.map((i) => (
            <li key={i.id} className="flex gap-3 py-4">
              <Image src={`/images/produk/${i.service}.png`} alt="" width={64} height={64} className="h-16 w-16 flex-none rounded border border-gray-200 object-cover" />
              <div className="min-w-0 flex-1 text-sm">
                <p className="font-semibold text-gray-900">{i.name}</p>
                <p className="text-gray-500">{rupiah(i.price)} × {i.qty}</p>
              </div>
              <p className="text-sm font-bold text-gray-900">{rupiah(i.price * i.qty)}</p>
            </li>
          ))}
        </ul>
        <dl className="space-y-2 border-t border-gray-200 px-5 py-4 text-sm">
          <div className="flex justify-between text-gray-700"><dt>Subtotal</dt><dd>{rupiah(total)}</dd></div>
          <div className="flex justify-between text-gray-700"><dt>Biaya layanan</dt><dd>Gratis</dd></div>
          <div className="flex justify-between border-t border-gray-200 pt-3 text-lg font-bold text-gray-900"><dt>Total</dt><dd>{rupiah(total)}</dd></div>
        </dl>
        <p className="border-t border-gray-200 px-5 py-3 text-xs leading-relaxed text-gray-500">
          Harga dihitung ulang di server saat pesanan dibuat. Kamu belum membayar apa pun sampai langkah berikutnya.
        </p>
      </aside>
    </form>
  );
}
