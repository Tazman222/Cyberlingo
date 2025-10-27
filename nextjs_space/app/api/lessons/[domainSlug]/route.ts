
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET(
  req: NextRequest,
  { params }: { params: { domainSlug: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Find domain by slug (convert slug to name)
    const domainName = params.domainSlug
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

    const domain = await prisma.domain.findFirst({
      where: {
        name: {
          contains: domainName.split(' ')[0], // Match first word for flexibility
        },
      },
      include: {
        lessons: {
          where: {
            isActive: true,
          },
          orderBy: {
            order: 'asc',
          },
          select: {
            id: true,
            title: true,
            description: true,
            order: true,
            estimatedMinutes: true,
            difficulty: true,
          },
        },
      },
    });

    if (!domain) {
      return NextResponse.json({ error: 'Domain not found' }, { status: 404 });
    }

    // Get user progress for this domain
    const userProgress = await prisma.userProgress.findMany({
      where: {
        userId: session.user.id,
        lesson: {
          domainId: domain.id,
        },
      },
      include: {
        lesson: {
          select: {
            id: true,
          },
        },
      },
    });

    const progressMap = new Map(
      userProgress.map((p) => [p.lesson.id, p.completed])
    );

    // Add progress to lessons
    const lessonsWithProgress = domain.lessons.map((lesson) => ({
      ...lesson,
      completed: progressMap.get(lesson.id) || false,
    }));

    return NextResponse.json({
      domain: {
        id: domain.id,
        name: domain.name,
        description: domain.description,
        color: domain.color,
      },
      lessons: lessonsWithProgress,
    });
  } catch (error: any) {
    console.error('Error fetching lessons:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
