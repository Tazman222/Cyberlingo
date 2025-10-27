
'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, Lock, CheckCircle2, Clock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { toast } from 'sonner';

interface LessonClientProps {
  domainSlug: string;
}

export function LessonClient({ domainSlug }: LessonClientProps) {
  const [domain, setDomain] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDomainLessons();
  }, [domainSlug]);

  const fetchDomainLessons = async () => {
    try {
      const response = await fetch(`/api/lessons/${domainSlug}`);
      if (response.ok) {
        const data = await response.json();
        setDomain(data);
      } else {
        toast.error('Failed to load domain lessons');
      }
    } catch (error) {
      console.error('Error fetching domain lessons:', error);
      toast.error('Error loading lessons');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-white text-xl text-center">Loading lessons...</div>
        </div>
      </div>
    );
  }

  if (!domain) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="bg-slate-800/50 border-white/10 p-12 text-center">
            <div className="text-6xl mb-4">🚧</div>
            <h2 className="text-2xl font-semibold text-white mb-2">Domain Not Found</h2>
            <p className="text-white/60 mb-6">
              This domain doesn't exist or is not yet available.
            </p>
            <Link href="/learn">
              <Button>Back to All Domains</Button>
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  const completedCount = domain.lessons.filter((l: any) => l.completed).length;
  const totalCount = domain.lessons.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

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
          <h1 className="text-4xl font-bold text-white mb-2">{domain.domain.name}</h1>
          <p className="text-white/60 text-lg">{domain.domain.description}</p>
        </div>

        {/* Lessons List */}
        {domain.lessons.length === 0 ? (
          <Card className="bg-slate-800/50 border-white/10 p-12 text-center">
            <div className="text-6xl mb-4">🚧</div>
            <h2 className="text-2xl font-semibold text-white mb-2">No Lessons Yet</h2>
            <p className="text-white/60">
              Lessons for this domain are being developed. Check back soon!
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {domain.lessons.map((lesson: any) => (
              <Card
                key={lesson.id}
                className="bg-slate-800/50 border-white/10 p-6 transition-all hover:bg-slate-800/70 hover:border-white/20"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    {lesson.completed ? (
                      <CheckCircle2 className="h-6 w-6 text-green-400 flex-shrink-0" />
                    ) : (
                      <div className="h-6 w-6 rounded-full border-2 border-cyan-400 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-semibold text-white">{lesson.title}</h3>
                        {lesson.completed && (
                          <Badge variant="outline" className="border-green-400/30 text-green-400 text-xs">
                            Completed
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-white/60 mb-2">{lesson.description}</p>
                      <div className="flex items-center gap-4 text-xs text-white/50">
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {lesson.estimatedMinutes} min
                        </div>
                        <Badge variant="outline" className="border-purple-400/30 text-purple-400 text-xs">
                          {lesson.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <Link href={`/learn/${domainSlug}/${lesson.id}`}>
                    <Button
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                    >
                      {lesson.completed ? 'Review' : 'Start Lesson'}
                    </Button>
                  </Link>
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
                <div className="text-3xl font-bold text-cyan-400">{completedCount}/{totalCount}</div>
                <div className="text-sm text-white/60">Lessons Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-400">{progressPercent}%</div>
                <div className="text-sm text-white/60">Domain Progress</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400">{completedCount * 50}</div>
                <div className="text-sm text-white/60">XP Earned</div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
