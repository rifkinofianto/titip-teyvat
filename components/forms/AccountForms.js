'use client';

import { useFormState } from 'react-dom';
import SubmitButton from '@/components/SubmitButton';
import { changePasswordAction, updateProfileAction } from '@/lib/actions';

function Feedback({ state }) {
  if (state?.error) return <p role="alert" className="alert-error">{state.error}</p>;
  if (state?.success) return <p role="status" className="alert-success">{state.success}</p>;
  return null;
}

export function ProfileForm({ user }) {
  const [state, formAction] = useFormState(updateProfileAction, null);
  return (
    <form action={formAction} className="card space-y-5 p-6" noValidate>
      <h2 className="text-lg font-bold text-gray-900">Informasi pribadi</h2>
      <Feedback state={state} />
      <div>
        <label htmlFor="p-name" className="label">Nama</label>
        <input id="p-name" name="name" defaultValue={user.name} required className="input" />
      </div>
      <div>
        <label htmlFor="p-email" className="label">Email</label>
        <input id="p-email" name="email" type="email" defaultValue={user.email} required className="input" />
      </div>
      <SubmitButton pendingText="Menyimpan...">Simpan</SubmitButton>
    </form>
  );
}

export function PasswordForm() {
  const [state, formAction] = useFormState(changePasswordAction, null);
  return (
    <form action={formAction} className="card space-y-5 p-6" noValidate>
      <h2 className="text-lg font-bold text-gray-900">Ganti password</h2>
      <Feedback state={state} />
      <div>
        <label htmlFor="pw-current" className="label">Password saat ini</label>
        <input id="pw-current" name="current" type="password" autoComplete="current-password" required className="input" />
      </div>
      <div>
        <label htmlFor="pw-next" className="label">Password baru</label>
        <input id="pw-next" name="next" type="password" autoComplete="new-password" minLength={8} required className="input" />
        <p className="mt-1.5 text-xs text-gray-500">Minimal 8 karakter.</p>
      </div>
      <SubmitButton pendingText="Menyimpan...">Ganti password</SubmitButton>
    </form>
  );
}
