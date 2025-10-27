
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET(
  req: NextRequest,
  { params }: { params: { domainSlug: string; lessonId: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const lesson = await prisma.lesson.findUnique({
      where: {
        id: params.lessonId,
      },
      include: {
        domain: {
          select: {
            id: true,
            name: true,
            color: true,
          },
        },
      },
    });

    if (!lesson) {
      return NextResponse.json({ error: 'Lesson not found' }, { status: 404 });
    }

    // Get user progress
    const progress = await prisma.userProgress.findUnique({
      where: {
        userId_lessonId: {
          userId: session.user.id,
          lessonId: lesson.id,
        },
      },
    });

    return NextResponse.json({
      lesson: {
        id: lesson.id,
        title: lesson.title,
        description: lesson.description,
        content: lesson.content,
        estimatedMinutes: lesson.estimatedMinutes,
        difficulty: lesson.difficulty,
        order: lesson.order,
        domain: lesson.domain,
      },
      progress: progress
        ? {
            completed: progress.completed,
            score: progress.score,
            timeSpent: progress.timeSpent,
            completedAt: progress.completedAt,
          }
        : null,
    });
  } catch (error: any) {
    console.error('Error fetching lesson:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
