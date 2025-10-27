
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import ForumsClient from './forums-client';

export default async function ForumsPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/');
  }

  return <ForumsClient />;
}
