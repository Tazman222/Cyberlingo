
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

    const { searchParams } = new URL(request.url);
    const examId = searchParams.get('examId');

    if (examId) {
      const exam = await prisma.mockExam.findUnique({
        where: { id: examId }
      });
      return NextResponse.json({ exam });
    }

    // Get user's exam history
    const exams = await prisma.mockExam.findMany({
      where: { userId: session.user.id },
      orderBy: { startedAt: 'desc' },
      take: 20
    });

    return NextResponse.json({ exams });
  } catch (error) {
    console.error('Error fetching mock exam:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { examType } = await request.json();

    // Get random questions for exam
    const questionCount = examType === 'full' ? 250 : examType === 'quick' ? 50 : 100;
    
    const questions = await prisma.question.findMany({
      where: { isActive: true },
      take: questionCount,
      orderBy: { createdAt: 'asc' }
    });

    // Create exam
    const exam = await prisma.mockExam.create({
      data: {
        userId: session.user.id,
        examType,
        status: 'in_progress',
        answers: { questions: questions.map(q => q.id) }
      }
    });

    return NextResponse.json({ exam, questions });
  } catch (error) {
    console.error('Error creating mock exam:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { examId, answers, timeSpent } = await request.json();

    // Calculate score
    const exam = await prisma.mockExam.findUnique({
      where: { id: examId }
    });

    if (!exam || exam.userId !== session.user.id) {
      return NextResponse.json({ error: 'Exam not found' }, { status: 404 });
    }

    const questionIds = (exam.answers as any).questions;
    const questions = await prisma.question.findMany({
      where: { id: { in: questionIds } }
    });

    let correct = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correct++;
      }
    });

    const score = (correct / questions.length) * 100;

    // Update exam
    const updatedExam = await prisma.mockExam.update({
      where: { id: examId },
      data: {
        status: 'completed',
        score,
        timeSpent,
        completedAt: new Date(),
        answers: { questions: questionIds, userAnswers: answers }
      }
    });

    return NextResponse.json({ exam: updatedExam, score });
  } catch (error) {
    console.error('Error submitting mock exam:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
