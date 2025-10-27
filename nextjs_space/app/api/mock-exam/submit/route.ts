
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { questions, userAnswers, timeSpent, examType } = body;

    // Calculate results
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    const domainStats: { [key: string]: { correct: number; total: number } } = {};

    questions.forEach((question: any, index: number) => {
      const userAnswer = userAnswers[index];
      const isCorrect = userAnswer === question.correctAnswer;
      
      if (isCorrect) {
        correctAnswers++;
      } else if (userAnswer !== undefined) {
        incorrectAnswers++;
      }

      // Track domain performance
      if (!domainStats[question.domain]) {
        domainStats[question.domain] = { correct: 0, total: 0 };
      }
      domainStats[question.domain].total++;
      if (isCorrect) {
        domainStats[question.domain].correct++;
      }
    });

    const totalQuestions = questions.length;
    const score = Math.round((correctAnswers / totalQuestions) * 100);
    const passingScore = 70;
    const passed = score >= passingScore;

    // Calculate domain breakdown
    const domainBreakdown = Object.entries(domainStats).map(([domain, stats]) => ({
      domain,
      correct: stats.correct,
      total: stats.total,
      percentage: Math.round((stats.correct / stats.total) * 100)
    }));

    // Update user stats
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: { stats: true }
    });

    if (user) {
      const xpGained = correctAnswers * 15; // 15 XP per correct answer
      
      await prisma.user.update({
        where: { id: user.id },
        data: {
          xp: { increment: xpGained },
          stats: {
            update: {
              totalXp: { increment: xpGained },
              questionsAnswered: { increment: totalQuestions },
              questionsCorrect: { increment: correctAnswers }
            }
          }
        }
      });

      // Save exam result (you could create a MockExamResult model)
      // For now, we'll just return the results
    }

    const result = {
      score,
      totalQuestions,
      correctAnswers,
      incorrectAnswers,
      timeSpent,
      passingScore,
      passed,
      domainBreakdown
    };

    return NextResponse.json(result);

  } catch (error) {
    console.error('Error submitting exam:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
