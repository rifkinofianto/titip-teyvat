'use client';

import { useFormState } from 'react-dom';
import SubmitButton from '@/components/SubmitButton';
import { subscribeNewsletterAction } from '@/lib/actions';

export default function NewsletterForm() {
  const [state, formAction] = useFormState(subscribeNewsletterAction, null);
  return (
    <form action={formAction} className="w-full max-w-md" noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Alamat email
      </label>
      <div className="flex">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="Alamat email kamu"
          className="w-full rounded-l-md border border-r-0 border-gray-300 bg-white px-4 py-2.5 text-sm placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        <SubmitButton pendingText="Mengirim..." className="rounded-r-md bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60">
          Berlangganan
        </SubmitButton>
      </div>
      {state?.error && <p role="alert" className="mt-2 text-sm text-red-700">{state.error}</p>}
      {state?.success && <p role="status" className="mt-2 text-sm text-emerald-700">{state.success}</p>}
    </form>
  );
}
