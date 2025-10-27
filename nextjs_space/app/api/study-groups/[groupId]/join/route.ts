
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function POST(
  request: NextRequest,
  { params }: { params: { groupId: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const groupId = params.groupId;

    // Check if group exists and has space
    const group = await prisma.studyGroup.findUnique({
      where: { id: groupId },
      include: {
        _count: {
          select: { members: true }
        }
      }
    });

    if (!group) {
      return NextResponse.json({ error: 'Group not found' }, { status: 404 });
    }

    if (group._count.members >= group.maxMembers) {
      return NextResponse.json({ error: 'Group is full' }, { status: 400 });
    }

    // Add member
    const membership = await prisma.studyGroupMember.create({
      data: {
        groupId,
        userId: session.user.id,
        role: 'member'
      }
    });

    return NextResponse.json({ membership });
  } catch (error) {
    console.error('Error joining study group:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
