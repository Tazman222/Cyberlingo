import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { DashboardClient } from './dashboard-client';

export default async function DashboardPage() {
  const session = await getServerSession();

  if (!session?.user?.email) {
    redirect('/');
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      progress: true,
      achievementProgress: {
        where: { unlocked: true },
        include: {
          achievement: true,
        },
        orderBy: {
          unlockedAt: 'desc',
        },
        take: 5,
      },
    },
  });

  if (!user) {
    redirect('/');
  }

  // Fetch all domains with lessons and user progress
  const domains = await prisma.domain.findMany({
    where: { isActive: true },
    include: {
      lessons: {
        include: {
          progress: {
            where: { userId: user.id },
          },
        },
      },
    },
    orderBy: { order: 'asc' },
  });

  // Transform domain data
  const domainData = domains.map((domain) => {
    const completedLessons = domain.lessons.filter((lesson) =>
      lesson.progress.some((p) => p.completed)
    ).length;

    return {
      id: domain.id,
      name: domain.name,
      slug: domain.id,
      description: domain.description,
      icon: domain.icon,
      color: domain.color,
      totalLessons: domain.lessons.length,
      completedLessons,
      isLocked: false, // Can add logic for unlocking domains
    };
  });

  // Calculate total stats
  const totalLessons = await prisma.lesson.count();
  const completedLessons = user.progress.filter((p) => p.completed).length;

  // Get total achievements count
  const totalAchievements = await prisma.achievement.count();
  const unlockedAchievements = user.achievementProgress.filter((ap) => ap.unlocked).length;

  // Recent achievements
  const recentAchievements = user.achievementProgress
    .filter((ap) => ap.unlocked)
    .slice(0, 3)
    .map((ap) => ({
      id: ap.achievement.id,
      name: ap.achievement.name,
      description: ap.achievement.description,
      icon: ap.achievement.icon,
      rarity: ap.achievement.rarity,
      unlockedAt: ap.unlockedAt?.toISOString() || new Date().toISOString(),
    }));

  return (
    <DashboardClient
      user={{
        name: user.displayName || user.username || 'User',
        level: user.level,
        xp: user.xp,
        xpToNextLevel: user.xpToNextLevel,
        streak: user.currentStreak,
        totalXp: user.totalXp,
      }}
      domains={domainData}
      recentAchievements={recentAchievements}
      stats={{
        totalLessons,
        completedLessons,
        totalAchievements,
        unlockedAchievements,
      }}
    />
  );
}
