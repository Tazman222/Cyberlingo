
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

    // Try to find domain by ID first, then by matching name pattern
    let domain = await prisma.domain.findUnique({
      where: {
        id: params.domainSlug,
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

    // If not found by ID, try to find by slug-style name
    if (!domain) {
      const slugName = params.domainSlug
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      domain = await prisma.domain.findFirst({
        where: {
          name: {
            contains: slugName.split(' ')[0],
            mode: 'insensitive',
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
    }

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
