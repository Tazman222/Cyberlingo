
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get user's study data
    const [user, stats, progress, studySessions] = await Promise.all([
      prisma.user.findUnique({ where: { id: session.user.id } }),
      prisma.userStats.findUnique({ where: { userId: session.user.id } }),
      prisma.userProgress.findMany({
        where: { userId: session.user.id },
        include: { lesson: { include: { domain: true } } }
      }),
      prisma.studySession.findMany({
        where: { userId: session.user.id },
        orderBy: { startTime: 'desc' },
        take: 10
      })
    ]);

    // Prepare data for AI analysis
    const userData = {
      level: user?.level || 1,
      totalXp: user?.totalXp || 0,
      currentStreak: user?.currentStreak || 0,
      stats: {
        questionsAnswered: stats?.questionsAnswered || 0,
        accuracyRate: stats?.accuracyRate || 0,
        totalStudyTime: stats?.totalStudyTime || 0,
        lessonsCompleted: stats?.lessonsCompleted || 0
      },
      progress: progress.map(p => ({
        lesson: p.lesson.title,
        domain: p.lesson.domain.name,
        score: p.score,
        completed: p.completed,
        attempts: p.attempts
      })),
      recentSessions: studySessions.map(s => ({
        type: s.sessionType,
        xpGained: s.xpGained,
        accuracy: s.questionsAnswered > 0 
          ? s.questionsCorrect / s.questionsAnswered 
          : 0
      }))
    };

    // Call AI for personalized recommendations
    const aiResponse = await fetch('https://apps.abacus.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.ABACUSAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        messages: [{
          role: 'user',
          content: `You are a CISSP exam preparation coach. Analyze this student's learning data and provide personalized study recommendations.

Student Data:
${JSON.stringify(userData, null, 2)}

Provide JSON recommendations with this structure:
{
  "weakAreas": ["domain1", "domain2"],
  "strongAreas": ["domain3"],
  "studyRecommendations": [
    {"action": "Focus on X", "reason": "Your accuracy is Y%", "priority": "high"}
  ],
  "examReadiness": {
    "score": 65,
    "message": "You're making good progress..."
  },
  "nextSteps": ["Complete lesson X", "Practice Y questions"]
}

Respond with raw JSON only.`
        }],
        response_format: { type: "json_object" },
        max_tokens: 1500
      })
    });

    if (!aiResponse.ok) {
      throw new Error('AI service error');
    }

    const aiData = await aiResponse.json();
    const recommendations = JSON.parse(aiData.choices[0].message.content);

    return NextResponse.json({ recommendations });
  } catch (error) {
    console.error('Error generating AI recommendations:', error);
    return NextResponse.json({ 
      error: 'Failed to generate recommendations',
      fallback: {
        weakAreas: [],
        strongAreas: [],
        studyRecommendations: [],
        examReadiness: { score: 0, message: 'Keep studying!' },
        nextSteps: []
      }
    }, { status: 500 });
  }
}
