
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { lessonId, timeSpent } = await req.json();

    if (!lessonId) {
      return NextResponse.json(
        { error: 'lessonId is required' },
        { status: 400 }
      );
    }

    // Create or update progress
    const progress = await prisma.userProgress.upsert({
      where: {
        userId_lessonId: {
          userId: session.user.id,
          lessonId,
        },
      },
      update: {
        completed: true,
        completedAt: new Date(),
        timeSpent: timeSpent || 0,
        attempts: {
          increment: 1,
        },
      },
      create: {
        userId: session.user.id,
        lessonId,
        completed: true,
        completedAt: new Date(),
        timeSpent: timeSpent || 0,
        attempts: 1,
      },
    });

    // Award XP for lesson completion
    const xpGained = 50;
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        xp: {
          increment: xpGained,
        },
      },
    });

    // Update user stats
    await prisma.userStats.upsert({
      where: { userId: session.user.id },
      update: {
        totalXp: {
          increment: xpGained,
        },
        lessonsCompleted: {
          increment: 1,
        },
        totalStudyTime: {
          increment: timeSpent || 0,
        },
      },
      create: {
        userId: session.user.id,
        totalXp: xpGained,
        lessonsCompleted: 1,
        totalStudyTime: timeSpent || 0,
      },
    });

    return NextResponse.json({
      success: true,
      progress,
      xpGained,
    });
  } catch (error: any) {
    console.error('Error completing lesson:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
