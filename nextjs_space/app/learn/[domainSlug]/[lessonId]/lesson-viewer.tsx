
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Clock, Award, Sparkles, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ReactMarkdown from 'react-markdown';
import { toast } from 'sonner';
import { BackButton } from '@/components/back-button';
import { AvatarDisplay } from '@/components/avatar-display';
import { HelpTooltip } from '@/components/help-tooltip';
import { getAvatarsByDomain } from '@/lib/avatars';

interface LessonViewerProps {
  domainSlug: string;
  lessonId: string;
}

export function LessonViewer({ domainSlug, lessonId }: LessonViewerProps) {
  const router = useRouter();
  const [lesson, setLesson] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    fetchLesson();
  }, [lessonId]);

  const fetchLesson = async () => {
    try {
      const response = await fetch(`/api/lessons/${domainSlug}/${lessonId}`);
      if (response.ok) {
        const data = await response.json();
        setLesson(data);
      } else {
        toast.error('Failed to load lesson');
      }
    } catch (error) {
      console.error('Error fetching lesson:', error);
      toast.error('Error loading lesson');
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteLesson = async () => {
    setCompleting(true);
    const timeSpent = Math.floor((Date.now() - startTime) / 1000); // seconds

    try {
      const response = await fetch('/api/progress/complete-lesson', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          lessonId,
          timeSpent,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        toast.success(`Lesson completed! +${data.xpGained} XP`);
        
        // Refresh lesson data
        await fetchLesson();
        
        // Navigate back to domain lessons
        router.push(`/learn/${domainSlug}`);
      } else {
        toast.error('Failed to mark lesson as complete');
      }
    } catch (error) {
      console.error('Error completing lesson:', error);
      toast.error('Error completing lesson');
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-cyan-400 border-t-transparent" />
          <div className="text-white text-xl">Loading lesson...</div>
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="h-16 w-16 text-white/50 mx-auto mb-4" />
          <div className="text-white text-xl">Lesson not found</div>
          <BackButton href={`/learn/${domainSlug}`} className="mt-4" />
        </div>
      </div>
    );
  }

  // Get the avatar for this domain
  const domainAvatars = getAvatarsByDomain(domainSlug);
  const avatar = domainAvatars[0]; // Get the primary avatar for this domain

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <BackButton 
          href={`/learn/${domainSlug}`} 
          label="Back to Lessons" 
          className="mb-6" 
        />

        {/* Lesson Header with Avatar */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Badge variant="outline" className="border-cyan-400/30 text-cyan-400">
              {lesson.lesson.domain.name}
            </Badge>
            <Badge variant="outline" className="border-purple-400/30 text-purple-400">
              {lesson.lesson.difficulty}
            </Badge>
            <div className="flex items-center text-white/60 text-sm">
              <Clock className="h-4 w-4 mr-1" />
              {lesson.lesson.estimatedMinutes} min
            </div>
            {lesson.progress?.completed && (
              <Badge variant="outline" className="border-green-400/30 text-green-400">
                <Check className="h-3 w-3 mr-1" />
                Completed
              </Badge>
            )}
          </div>

          <h1 className="text-4xl font-bold text-white mb-4">{lesson.lesson.title}</h1>
          <p className="text-white/70 text-lg mb-6">{lesson.lesson.description}</p>

          {/* Avatar Guide */}
          {avatar && (
            <AvatarDisplay 
              avatar={avatar} 
              message={`Welcome to this ${lesson.lesson.difficulty} lesson! I'll guide you through ${lesson.lesson.title.toLowerCase()}. Take your time and learn at your own pace.`}
            />
          )}

          {/* Instruction Card */}
          <Card className="glass-card border-cyan-400/20 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 p-4 mb-6">
            <div className="flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-white font-semibold mb-1 flex items-center gap-2">
                  Learning Tips
                  <HelpTooltip content="Following these tips will help you retain information better and master CISSP concepts more effectively." />
                </h3>
                <ul className="text-white/70 text-sm space-y-1">
                  <li>• Read through the entire lesson before clicking complete</li>
                  <li>• Take notes on key concepts you want to remember</li>
                  <li>• Complete the related exercises after finishing the lesson</li>
                  <li>• Review completed lessons regularly for better retention</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>

        {/* Lesson Content */}
        <Card className="bg-slate-800/50 border-white/10 p-8 mb-8">
          <div className="prose prose-invert prose-cyan max-w-none">
            <ReactMarkdown
              components={{
                h1: ({ ...props }) => <h1 className="text-3xl font-bold text-white mt-8 mb-4" {...props} />,
                h2: ({ ...props }) => <h2 className="text-2xl font-bold text-white mt-6 mb-3" {...props} />,
                h3: ({ ...props }) => <h3 className="text-xl font-semibold text-cyan-400 mt-4 mb-2" {...props} />,
                p: ({ ...props }) => <p className="text-white/80 my-3 leading-relaxed" {...props} />,
                ul: ({ ...props }) => <ul className="list-disc list-inside text-white/80 my-3 space-y-1" {...props} />,
                ol: ({ ...props }) => <ol className="list-decimal list-inside text-white/80 my-3 space-y-1" {...props} />,
                li: ({ ...props }) => <li className="text-white/80" {...props} />,
                strong: ({ ...props }) => <strong className="text-white font-semibold" {...props} />,
                table: ({ ...props }) => (
                  <div className="overflow-x-auto my-4">
                    <table className="min-w-full border-collapse border border-white/20" {...props} />
                  </div>
                ),
                thead: ({ ...props }) => <thead className="bg-slate-700/50" {...props} />,
                th: ({ ...props}) => <th className="border border-white/20 px-4 py-2 text-left text-white font-semibold" {...props} />,
                td: ({ ...props }) => <td className="border border-white/20 px-4 py-2 text-white/80" {...props} />,
              }}
            >
              {lesson.lesson.content}
            </ReactMarkdown>
          </div>
        </Card>

        {/* Complete Lesson Button */}
        {!lesson.progress?.completed && (
          <div className="flex flex-col items-center gap-4">
            <p className="text-white/60 text-sm">
              Ready to move forward? Click below to mark this lesson as complete and earn XP!
            </p>
            <Button
              size="lg"
              onClick={handleCompleteLesson}
              disabled={completing}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-8"
            >
              {completing ? (
                'Completing...'
              ) : (
                <>
                  <Award className="mr-2 h-5 w-5" />
                  Complete Lesson (+50 XP)
                </>
              )}
            </Button>
          </div>
        )}

        {lesson.progress?.completed && avatar && (
          <Card className="glass-card border-green-400/20 bg-gradient-to-r from-green-500/5 to-emerald-500/5 p-6">
            <div className="flex items-center gap-3">
              <Check className="h-6 w-6 text-green-400" />
              <div>
                <h3 className="text-white font-semibold">Lesson Completed!</h3>
                <p className="text-white/70 text-sm">
                  "{avatar.personality.encouragements[Math.floor(Math.random() * avatar.personality.encouragements.length)]}"
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
