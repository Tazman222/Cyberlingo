
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function POST(
  request: NextRequest,
  { params }: { params: { postId: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { content } = await request.json();
    const postId = params.postId;

    const reply = await prisma.forumReply.create({
      data: {
        postId,
        userId: session.user.id,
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

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Error creating forum reply:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
