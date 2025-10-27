
export const dynamic = 'force-dynamic';
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const groups = await prisma.studyGroup.findMany({
      where: {
        OR: [
          { isPrivate: false },
          {
            members: {
              some: { userId: session.user.id }
            }
          }
        ]
      },
      include: {
        owner: {
          select: {
            displayName: true,
            username: true
          }
        },
        members: {
          include: {
            user: {
              select: {
                displayName: true,
                username: true,
                level: true
              }
            }
          }
        },
        _count: {
          select: { members: true }
        }
      }
    });

    return NextResponse.json({ groups });
  } catch (error) {
    console.error('Error fetching study groups:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { name, description, domainId, isPrivate, maxMembers } = await request.json();

    const group = await prisma.studyGroup.create({
      data: {
        name,
        description,
        ownerId: session.user.id,
        domainId,
        isPrivate: isPrivate || false,
        maxMembers: maxMembers || 50,
        members: {
          create: {
            userId: session.user.id,
            role: 'admin'
          }
        }
      }
    });

    return NextResponse.json({ group });
  } catch (error) {
    console.error('Error creating study group:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
