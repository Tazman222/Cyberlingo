
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'all_time';
    const limit = parseInt(searchParams.get('limit') || '50');

    // Get or create leaderboard for this type
    let leaderboard = await prisma.leaderboard.findFirst({
      where: { type, isActive: true }
    });

    if (!leaderboard) {
      // Create leaderboard
      const now = new Date();
      let startDate = now;
      let endDate = null;

      if (type === 'weekly') {
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
        endDate = new Date(startDate.getTime() + 7 * 24 * 60 * 60 * 1000);
      } else if (type === 'monthly') {
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      }

      leaderboard = await prisma.leaderboard.create({
        data: {
          name: `${type.charAt(0).toUpperCase() + type.slice(1)} Leaderboard`,
          type,
          startDate,
          endDate,
          isActive: true
        }
      });
    }

    // Get top users by XP
    const topUsers = await prisma.user.findMany({
      orderBy: { totalXp: 'desc' },
      take: limit,
      select: {
        id: true,
        displayName: true,
        username: true,
        totalXp: true,
        level: true,
        currentStreak: true
      }
    });

    // Update leaderboard entries
    for (let i = 0; i < topUsers.length; i++) {
      await prisma.leaderboardEntry.upsert({
        where: {
          leaderboardId_userId: {
            leaderboardId: leaderboard.id,
            userId: topUsers[i].id
          }
        },
        update: {
          rank: i + 1,
          score: topUsers[i].totalXp
        },
        create: {
          leaderboardId: leaderboard.id,
          userId: topUsers[i].id,
          rank: i + 1,
          score: topUsers[i].totalXp
        }
      });
    }

    // Get current user's rank
    const currentUserRank = topUsers.findIndex(u => u.id === session.user.id) + 1;

    return NextResponse.json({
      leaderboard: {
        id: leaderboard.id,
        type: leaderboard.type,
        topUsers: topUsers.map((user, index) => ({
          ...user,
          rank: index + 1
        })),
        currentUserRank: currentUserRank || null
      }
    });
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
