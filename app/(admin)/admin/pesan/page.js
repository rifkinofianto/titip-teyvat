import PageHeader from '@/components/admin/PageHeader';
import { query } from '@/lib/db';
import { markMessageHandledAction } from '@/lib/actions';
import { formatDate } from '@/lib/format';

export default async function AdminPesan() {
  const messages = await query('SELECT * FROM contact_messages ORDER BY created_at DESC');

  return (
    <>
      <PageHeader title="Pesan masuk" subtitle="Pesan dari formulir Hubungi kami." />
      {messages.length === 0 ? (
        <p className="rounded-lg border border-gray-200 bg-white p-10 text-center text-gray-500">Belum ada pesan.</p>
      ) : (
        <ul className="space-y-4">
          {messages.map((m) => (
            <li key={m.id} className="rounded-lg border border-gray-200 bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-gray-900">{m.name}</p>
                  <a href={`mailto:${m.email}`} className="text-sm text-primary hover:underline">{m.email}</a>
                  <p className="text-xs text-gray-400">{formatDate(m.created_at)}</p>
                </div>
                <form action={markMessageHandledAction}>
                  <input type="hidden" name="id" value={m.id} />
                  <button type="submit" className={m.handled ? 'btn-light !py-1.5' : 'btn-primary !py-1.5'}>{m.handled ? 'Tandai belum ditangani' : 'Tandai sudah ditangani'}</button>
                </form>
              </div>
              <p className="mt-3 whitespace-pre-line text-gray-700">{m.message}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
