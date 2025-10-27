
export const dynamic = 'force-dynamic';
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const domainId = searchParams.get('domainId');

    const posts = await prisma.forumPost.findMany({
      where: domainId ? { domainId } : undefined,
      include: {
        user: {
          select: {
            displayName: true,
            username: true,
            level: true
          }
        },
        replies: {
          include: {
            user: {
              select: {
                displayName: true,
                username: true
              }
            }
          }
        }
      },
      orderBy: [
        { isPinned: 'desc' },
        { createdAt: 'desc' }
      ]
    });

    return NextResponse.json({ posts });
  } catch (error) {
    console.error('Error fetching forum posts:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { domainId, title, content } = await request.json();

    const post = await prisma.forumPost.create({
      data: {
        domainId,
        userId: session.user.id,
        title,
        content
      },
      include: {
        user: {
          select: {
            displayName: true,
            username: true,
            level: true
          }
        }
      }
    });

    return NextResponse.json({ post });
  } catch (error) {
    console.error('Error creating forum post:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
