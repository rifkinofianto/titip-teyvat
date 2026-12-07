import Header from '@/components/shop/Header';
import { getUser } from '@/lib/auth';
import { services, site } from '@/lib/site';

export default async function SiteHeader() {
  const user = await getUser();
  return <Header user={user} categories={services} shop={site} />;
}
