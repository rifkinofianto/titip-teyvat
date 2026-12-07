import { redirect } from 'next/navigation';
import Breadcrumb from '@/components/shop/Breadcrumb';
import AuthForm from '@/components/forms/AuthForm';
import { getUser } from '@/lib/auth';

export const metadata = { title: 'Masuk' };
export const dynamic = 'force-dynamic';

export default async function MasukPage({ searchParams }) {
  if (await getUser()) redirect('/');
  const next = typeof searchParams?.next === 'string' ? searchParams.next : '/';
  return (
    <>
      <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Masuk' }]} />
      <div className="shop-container py-10"><AuthForm mode="login" next={next} /></div>
    </>
  );
}
