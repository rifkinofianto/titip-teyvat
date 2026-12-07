'use client';

import { useFormState } from 'react-dom';
import SubmitButton from '@/components/SubmitButton';
import { contactAction } from '@/lib/actions';

export default function ContactForm() {
  const [state, formAction] = useFormState(contactAction, null);
  return (
    <form action={formAction} className="card space-y-5 p-6" noValidate>
      <h2 className="text-lg font-bold text-gray-900">Kirim pesan</h2>
      {state?.error && <p role="alert" className="alert-error">{state.error}</p>}
      {state?.success && <p role="status" className="alert-success">{state.success}</p>}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="label">Nama</label>
          <input id="c-name" name="name" required className="input" />
        </div>
        <div>
          <label htmlFor="c-email" className="label">Email</label>
          <input id="c-email" name="email" type="email" required className="input" />
        </div>
      </div>
      <div>
        <label htmlFor="c-message" className="label">Pesan</label>
        <textarea id="c-message" name="message" rows={6} required className="input" />
      </div>
      <SubmitButton pendingText="Mengirim...">Kirim</SubmitButton>
    </form>
  );
}
