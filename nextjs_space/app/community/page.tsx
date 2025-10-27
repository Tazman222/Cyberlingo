
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import CommunityClient from './community-client';

export default async function CommunityPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/');
  }

  return <CommunityClient />;
}
