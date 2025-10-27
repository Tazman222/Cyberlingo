
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { AnalyticsClient } from './analytics-client';

export default async function AnalyticsPage() {
  const session = await getServerSession();

  if (!session?.user?.email) {
    redirect('/');
  }

  // Fetch user and progress data
  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      progress: {
        include: {
          lesson: {
            include: {
              domain: true,
            },
          },
        },
      },
      achievementProgress: {
        include: {
          achievement: true,
        },
      },
    },
  });

  if (!user) {
    redirect('/');
  }

  // Calculate analytics data
  const totalLessons = await prisma.lesson.count();
  const completedLessons = user.progress.filter((p) => p.completed).length;
  const completionRate = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

  // Domain progress
  const domains = await prisma.domain.findMany({
    where: { isActive: true },
    include: {
      lessons: {
        include: {
          progress: {
            where: {
              userId: user.id,
            },
          },
        },
      },
    },
    orderBy: { order: 'asc' },
  });

  const domainProgress = domains.map((domain) => {
    const totalDomainLessons = domain.lessons.length;
    const completedDomainLessons = domain.lessons.filter((lesson) =>
      lesson.progress.some((p) => p.completed)
    ).length;
    return {
      name: domain.name,
      slug: domain.id,
      completed: completedDomainLessons,
      total: totalDomainLessons,
      percentage: totalDomainLessons > 0 ? (completedDomainLessons / totalDomainLessons) * 100 : 0,
    };
  });

  // Study activity (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const recentActivity = await prisma.userProgress.findMany({
    where: {
      userId: user.id,
      updatedAt: {
        gte: sevenDaysAgo,
      },
    },
    orderBy: {
      updatedAt: 'desc',
    },
    take: 20,
    include: {
      lesson: {
        include: {
          domain: true,
        },
      },
    },
  });

  // Achievement stats
  const totalAchievements = await prisma.achievement.count();
  const unlockedAchievements = user.achievementProgress.filter((ap) => ap.unlocked).length;

  return (
    <AnalyticsClient
      user={{
        name: user.displayName || user.username || 'User',
        email: user.email,
        level: user.level,
        xp: user.xp,
        xpToNextLevel: user.xpToNextLevel,
        streak: user.currentStreak,
        longestStreak: user.longestStreak,
        totalXp: user.totalXp,
      }}
      stats={{
        completedLessons,
        totalLessons,
        completionRate,
        unlockedAchievements,
        totalAchievements,
      }}
      domainProgress={domainProgress}
      recentActivity={recentActivity.map((activity) => ({
        id: activity.id,
        lessonName: activity.lesson.title,
        domainName: activity.lesson.domain.name,
        xpEarned: 50, // Default XP value since it's not tracked in UserProgress
        completed: activity.completed,
        date: activity.updatedAt.toISOString(),
      }))}
    />
  );
}

