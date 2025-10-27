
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

    const friends = await prisma.friendship.findMany({
      where: {
        userId: session.user.id,
        status: 'accepted'
      },
      include: {
        friend: {
          select: {
            id: true,
            displayName: true,
            username: true,
            level: true,
            totalXp: true,
            currentStreak: true
          }
        }
      }
    });

    return NextResponse.json({ friends });
  } catch (error) {
    console.error('Error fetching friends:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { friendEmail } = await request.json();

    // Find friend by email
    const friend = await prisma.user.findUnique({
      where: { email: friendEmail }
    });

    if (!friend) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (friend.id === session.user.id) {
      return NextResponse.json({ error: 'Cannot add yourself as friend' }, { status: 400 });
    }

    // Create friendship
    const friendship = await prisma.friendship.create({
      data: {
        userId: session.user.id,
        friendId: friend.id,
        status: 'accepted' // Auto-accept for simplicity
      }
    });

    // Create reverse friendship
    await prisma.friendship.create({
      data: {
        userId: friend.id,
        friendId: session.user.id,
        status: 'accepted'
      }
    });

    return NextResponse.json({ friendship });
  } catch (error) {
    console.error('Error adding friend:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
