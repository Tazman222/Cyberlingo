
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const count = parseInt(searchParams.get('count') || '50');

    // Get all domains
    const domains = await prisma.domain.findMany({
      where: { isActive: true }
    });

    // Get lessons from all domains
    const lessons = await prisma.lesson.findMany({
      where: {
        domainId: { in: domains.map((d: any) => d.id) }
      },
      include: {
        domain: true
      }
    });

    if (lessons.length === 0) {
      return NextResponse.json({ error: 'No lessons found' }, { status: 404 });
    }

    // Get all exercises (in a real app, you'd have exercises in the database)
    // For now, we'll use the extended exercises from the file system
    const { getAllExercises } = await import('@/lib/exercises-extended');
    const allExercises = getAllExercises();

    // If we don't have enough exercises, generate some mock ones
    let exercisePool = [...allExercises];
    
    while (exercisePool.length < count) {
      // Duplicate and shuffle to reach desired count
      exercisePool = [...exercisePool, ...allExercises];
    }

    // Shuffle and select the required number
    const examQuestions = exercisePool
      .sort(() => Math.random() - 0.5)
      .slice(0, count)
      .map((ex: any, index: number) => ({
        id: `q-${index}`,
        question: ex.question,
        options: ex.options || ['True', 'False'],
        correctAnswer: typeof ex.correctAnswer === 'number' ? ex.correctAnswer : 0,
        explanation: ex.explanation,
        domain: domains.find((d: any) => d.name.toLowerCase().includes(ex.domainId.split('-')[0]))?.name || 'General',
        difficulty: ex.difficulty
      }));

    return NextResponse.json({
      questions: examQuestions,
      count: examQuestions.length
    });

  } catch (error) {
    console.error('Error generating exam:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
