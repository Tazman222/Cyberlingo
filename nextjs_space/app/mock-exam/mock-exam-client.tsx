
'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Clock, Trophy, Target, Play, History } from 'lucide-react';
import { toast } from 'sonner';

interface MockExam {
  id: string;
  examType: string;
  status: string;
  score?: number;
  timeSpent?: number;
  startedAt: string;
  completedAt?: string;
}

interface Question {
  id: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: string;
}

export default function MockExamClient() {
  const { data: session } = useSession() || {};
  const [examHistory, setExamHistory] = useState<MockExam[]>([]);
  const [activeExam, setActiveExam] = useState<MockExam | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExamHistory();
  }, []);

  useEffect(() => {
    if (activeExam && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleSubmitExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [activeExam, timeRemaining]);

  const loadExamHistory = async () => {
    try {
      const response = await fetch('/api/mock-exam');
      const data = await response.json();
      setExamHistory(data.exams || []);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load exam history');
      setLoading(false);
    }
  };

  const startExam = async (examType: string) => {
    try {
      const response = await fetch('/api/mock-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ examType })
      });
      const data = await response.json();
      
      setActiveExam(data.exam);
      setQuestions(data.questions);
      setCurrentQuestionIndex(0);
      setAnswers({});
      
      // Set timer based on exam type
      const timeInSeconds = examType === 'full' ? 21600 : examType === 'quick' ? 3000 : 7200;
      setTimeRemaining(timeInSeconds);
      
      toast.success(`${examType.charAt(0).toUpperCase() + examType.slice(1)} exam started!`);
    } catch (error) {
      toast.error('Failed to start exam');
    }
  };

  const handleAnswerSelect = (answer: string) => {
    if (!questions[currentQuestionIndex]) return;
    setAnswers({
      ...answers,
      [questions[currentQuestionIndex].id]: answer
    });
  };

  const handleSubmitExam = async () => {
    if (!activeExam) return;

    try {
      const timeSpent = examType === 'full' ? 21600 - timeRemaining : 
                        examType === 'quick' ? 3000 - timeRemaining : 
                        7200 - timeRemaining;
      
      const response = await fetch('/api/mock-exam', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          examId: activeExam.id,
          answers,
          timeSpent
        })
      });
      const data = await response.json();
      
      toast.success(`Exam completed! Score: ${data.score.toFixed(1)}%`);
      setActiveExam(null);
      setQuestions([]);
      loadExamHistory();
    } catch (error) {
      toast.error('Failed to submit exam');
    }
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const examType = activeExam?.examType || 'full';

  if (loading) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (activeExam && questions.length > 0) {
    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

    return (
      <div className="container mx-auto py-8 max-w-4xl">
        <Card className="glass-card border-cyber-blue/30">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Mock CISSP Exam</CardTitle>
                <CardDescription>
                  Question {currentQuestionIndex + 1} of {questions.length}
                </CardDescription>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant="outline" className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {formatTime(timeRemaining)}
                </Badge>
                <Badge variant="outline" className="flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  {Object.keys(answers).length} / {questions.length}
                </Badge>
              </div>
            </div>
            <Progress value={progress} className="mt-4" />
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <Badge className="mb-4">{currentQuestion.difficulty}</Badge>
                <p className="text-lg font-medium mb-6">{currentQuestion.questionText}</p>
              </div>

              <div className="space-y-3">
                {currentQuestion.options?.map((option: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(option)}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                      answers[currentQuestion.id] === option
                        ? 'border-cyber-blue bg-cyber-blue/10'
                        : 'border-border hover:border-cyber-blue/50'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="flex justify-between pt-6">
                <Button
                  variant="outline"
                  onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                  disabled={currentQuestionIndex === 0}
                >
                  Previous
                </Button>
                {currentQuestionIndex === questions.length - 1 ? (
                  <Button onClick={handleSubmitExam} className="bg-cyber-blue">
                    Submit Exam
                  </Button>
                ) : (
                  <Button
                    onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
                    className="bg-cyber-blue"
                  >
                    Next
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 max-w-6xl">
      <h1 className="text-4xl font-bold mb-8 gradient-text">Mock CISSP Exam</h1>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Card className="glass-card border-cyber-blue/30 hover:border-cyber-blue/60 transition-all cursor-pointer"
              onClick={() => startExam('quick')}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Play className="w-5 h-5 text-cyber-blue" />
              Quick Practice
            </CardTitle>
            <CardDescription>50 Questions • 50 Minutes</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Perfect for quick study sessions and topic review.
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card border-cyber-purple/30 hover:border-cyber-purple/60 transition-all cursor-pointer"
              onClick={() => startExam('domain_specific')}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-cyber-purple" />
              Domain Focused
            </CardTitle>
            <CardDescription>100 Questions • 120 Minutes</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Practice specific CISSP domains in depth.
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card border-green-500/30 hover:border-green-500/60 transition-all cursor-pointer"
              onClick={() => startExam('full')}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-green-500" />
              Full Exam
            </CardTitle>
            <CardDescription>250 Questions • 6 Hours</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Complete CISSP exam simulation experience.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card border-cyber-blue/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-5 h-5" />
            Exam History
          </CardTitle>
        </CardHeader>
        <CardContent>
          {examHistory.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No exam history yet. Start your first mock exam above!
            </p>
          ) : (
            <div className="space-y-4">
              {examHistory.map((exam) => (
                <div key={exam.id} className="flex items-center justify-between p-4 rounded-lg border border-border">
                  <div>
                    <p className="font-medium capitalize">{exam.examType} Exam</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(exam.startedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge variant={exam.status === 'completed' ? 'default' : 'secondary'}>
                      {exam.status}
                    </Badge>
                    {exam.score !== undefined && (
                      <p className="text-lg font-bold text-cyber-blue mt-1">
                        {exam.score.toFixed(1)}%
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
