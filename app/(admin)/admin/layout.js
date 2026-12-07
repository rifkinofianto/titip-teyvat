import { requireAdmin } from '@/lib/auth';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { site } from '@/lib/site';

export const metadata = { title: 'Panel admin' };
export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }) {
  const user = await requireAdmin();
  return (
    <div className="min-h-screen bg-bo-bg">
      <AdminSidebar user={user} shopName={site.name} />
      <div className="lg:pl-64">
        <main className="p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
