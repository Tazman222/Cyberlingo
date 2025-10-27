import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { PracticeClient } from './practice-client';
import { extendedExercises } from '@/lib/exercises-extended';

export default async function PracticePage() {
  const session = await getServerSession();

  if (!session?.user?.email) {
    redirect('/');
  }

  // Fetch domains
  const domains = await prisma.domain.findMany({
    where: { isActive: true },
    orderBy: { order: 'asc' },
  });

  // Count questions per domain
  const domainData = domains.map((domain) => {
    const questionCount = extendedExercises.filter(
      (ex) => ex.domainId === domain.id
    ).length;

    return {
      id: domain.id,
      name: domain.name,
      slug: domain.id,
      icon: domain.icon,
      color: domain.color,
      questionCount,
    };
  });

  return <PracticeClient domains={domainData} />;
}
