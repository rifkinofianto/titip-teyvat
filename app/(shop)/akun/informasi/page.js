import Breadcrumb from '@/components/shop/Breadcrumb';
import { ProfileForm, PasswordForm } from '@/components/forms/AccountForms';
import { requireUser } from '@/lib/auth';

export const metadata = { title: 'Informasi pribadi' };
export const dynamic = 'force-dynamic';

export default async function InformasiPage() {
  const user = await requireUser('/akun/informasi');
  return (
    <>
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Akun saya', href: '/akun' }, { label: 'Informasi pribadi' }]} />
      <div className="shop-container py-8">
        <h1 className="page-title mb-6">Informasi pribadi</h1>
        <div className="grid max-w-4xl gap-6 md:grid-cols-2">
          <ProfileForm user={user} />
          <PasswordForm />
        </div>
      </div>
    </>
  );
}
