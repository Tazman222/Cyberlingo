
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Check, Clock, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { toast } from 'sonner';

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
        <div className="text-white text-xl">Loading lesson...</div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Lesson not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <Link href={`/learn/${domainSlug}`}>
          <Button variant="ghost" className="mb-6 text-white/80 hover:text-white hover:bg-white/10">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Lessons
          </Button>
        </Link>

        {/* Lesson Header */}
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
          </div>

          <h1 className="text-4xl font-bold text-white mb-4">{lesson.lesson.title}</h1>
          <p className="text-white/70 text-lg">{lesson.lesson.description}</p>

          {lesson.progress?.completed && (
            <div className="mt-4 flex items-center text-green-400">
              <Check className="h-5 w-5 mr-2" />
              <span className="font-medium">Completed</span>
            </div>
          )}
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
          <div className="flex justify-center">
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
      </div>
    </div>
  );
}
