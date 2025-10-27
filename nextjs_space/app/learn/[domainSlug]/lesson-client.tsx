
'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, Lock, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

interface LessonClientProps {
  domainSlug: string;
}

export function LessonClient({ domainSlug }: LessonClientProps) {
  const router = useRouter();

  // Mock data - will be replaced with real domain/lesson data
  const domainData: Record<string, any> = {
    'security-risk-management': {
      name: 'Security and Risk Management',
      description: 'Master the fundamentals of security governance, risk management, and compliance.',
      lessons: [
        { id: 1, title: 'Introduction to Security Governance', completed: false, locked: false },
        { id: 2, title: 'Risk Management Fundamentals', completed: false, locked: false },
        { id: 3, title: 'Compliance and Legal Requirements', completed: false, locked: false },
        { id: 4, title: 'Security Policies and Procedures', completed: false, locked: true },
        { id: 5, title: 'Business Continuity Planning', completed: false, locked: true },
      ]
    }
  };

  const domain = domainData[domainSlug] || {
    name: 'Coming Soon',
    description: 'This domain is being developed and will be available soon!',
    lessons: []
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <Link href="/learn">
          <Button variant="ghost" className="mb-6 text-white/80 hover:text-white hover:bg-white/10">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Domains
          </Button>
        </Link>

        {/* Domain Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">{domain.name}</h1>
          <p className="text-white/60 text-lg">{domain.description}</p>
        </div>

        {/* Lessons List */}
        {domain.lessons.length === 0 ? (
          <Card className="bg-slate-800/50 border-white/10 p-12 text-center">
            <div className="text-6xl mb-4">🚧</div>
            <h2 className="text-2xl font-semibold text-white mb-2">Content Coming Soon</h2>
            <p className="text-white/60">
              This domain is currently being developed. Check back in Conversation 2 for complete lessons and quizzes!
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {domain.lessons.map((lesson: any) => (
              <Card
                key={lesson.id}
                className={`bg-slate-800/50 border-white/10 p-6 transition-all ${
                  lesson.locked
                    ? 'opacity-60'
                    : 'hover:bg-slate-800/70 cursor-pointer'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {lesson.completed ? (
                      <CheckCircle2 className="h-6 w-6 text-green-400" />
                    ) : lesson.locked ? (
                      <Lock className="h-6 w-6 text-white/40" />
                    ) : (
                      <div className="h-6 w-6 rounded-full border-2 border-cyan-400" />
                    )}
                    <div>
                      <h3 className="text-lg font-semibold text-white">{lesson.title}</h3>
                      <p className="text-sm text-white/60">
                        {lesson.locked ? 'Complete previous lessons to unlock' : 'Ready to start'}
                      </p>
                    </div>
                  </div>
                  {!lesson.locked && (
                    <Button
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                      onClick={() => alert('Lesson content will be available in Conversation 2!')}
                    >
                      Start Lesson
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Progress Summary */}
        {domain.lessons.length > 0 && (
          <Card className="mt-8 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-cyan-400/30 p-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold text-cyan-400">0/{domain.lessons.length}</div>
                <div className="text-sm text-white/60">Lessons Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-400">0%</div>
                <div className="text-sm text-white/60">Domain Progress</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400">0</div>
                <div className="text-sm text-white/60">XP Earned</div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
