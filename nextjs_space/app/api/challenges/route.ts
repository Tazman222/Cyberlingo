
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

    const activeChallenges = await prisma.challenge.findMany({
      where: {
        isActive: true,
        endDate: { gte: new Date() }
      },
      include: {
        participants: {
          where: { userId: session.user.id }
        }
      },
      orderBy: { startDate: 'desc' }
    });

    return NextResponse.json({ challenges: activeChallenges });
  } catch (error) {
    console.error('Error fetching challenges:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { challengeId } = await request.json();

    // Join challenge
    const participation = await prisma.challengeParticipant.create({
      data: {
        challengeId,
        userId: session.user.id,
        progress: 0,
        completed: false
      }
    });

    return NextResponse.json({ participation });
  } catch (error) {
    console.error('Error joining challenge:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
