
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Trophy, 
  Target, 
  BookOpen,
  Play,
  RotateCcw,
  ChevronLeft,
  ChevronRight 
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { BackButton } from '@/components/back-button';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  domain: string;
  difficulty: string;
}

interface ExamResult {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  timeSpent: number;
  passingScore: number;
  passed: boolean;
  domainBreakdown: {
    domain: string;
    correct: number;
    total: number;
    percentage: number;
  }[];
}

export default function MockExamClient() {
  const router = useRouter();
  const { data: session } = useSession() || {};
  
  // Exam setup states
  const [examStarted, setExamStarted] = useState(false);
  const [examCompleted, setExamCompleted] = useState(false);
  const [examType, setExamType] = useState<'short' | 'full' | null>(null);
  
  // Question states
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: number }>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set());
  
  // Timer states
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  
  // Review mode states
  const [reviewMode, setReviewMode] = useState(false);
  const [examResult, setExamResult] = useState<ExamResult | null>(null);
  
  const [isLoading, setIsLoading] = useState(false);

  // Timer countdown
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (timerActive && timeRemaining > 0 && !examCompleted) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            // Time's up - auto submit
            handleSubmitExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [timerActive, timeRemaining, examCompleted]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startExam = async (type: 'short' | 'full') => {
    setIsLoading(true);
    try {
      const questionCount = type === 'short' ? 50 : 125;
      const timeLimit = type === 'short' ? 60 * 60 : 3 * 60 * 60; // 1 hour or 3 hours
      
      const response = await fetch(`/api/mock-exam/generate?count=${questionCount}`);
      if (!response.ok) throw new Error('Failed to generate exam');
      
      const data = await response.json();
      
      setQuestions(data.questions);
      setExamType(type);
      setTimeRemaining(timeLimit);
      setExamStarted(true);
      setTimerActive(true);
      toast.success(`Mock exam started! ${questionCount} questions, ${formatTime(timeLimit)} time limit.`);
    } catch (error) {
      console.error('Error starting exam:', error);
      toast.error('Failed to start exam');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (!reviewMode) {
      setUserAnswers({
        ...userAnswers,
        [currentQuestionIndex]: answerIndex
      });
    }
  };

  const toggleFlag = () => {
    const newFlagged = new Set(flaggedQuestions);
    if (newFlagged.has(currentQuestionIndex)) {
      newFlagged.delete(currentQuestionIndex);
    } else {
      newFlagged.add(currentQuestionIndex);
    }
    setFlaggedQuestions(newFlagged);
  };

  const goToQuestion = (index: number) => {
    setCurrentQuestionIndex(index);
  };

  const handleSubmitExam = async () => {
    setTimerActive(false);
    setIsLoading(true);
    
    try {
      const timeSpent = (examType === 'short' ? 60 * 60 : 3 * 60 * 60) - timeRemaining;
      
      const response = await fetch('/api/mock-exam/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questions,
          userAnswers,
          timeSpent,
          examType
        })
      });
      
      if (!response.ok) throw new Error('Failed to submit exam');
      
      const result = await response.json();
      setExamResult(result);
      setExamCompleted(true);
      setReviewMode(true);
      setCurrentQuestionIndex(0);
      
      toast.success(result.passed ? 'Congratulations! You passed!' : 'Keep studying! You can retake the exam.');
    } catch (error) {
      console.error('Error submitting exam:', error);
      toast.error('Failed to submit exam');
      setTimerActive(true); // Resume timer on error
    } finally {
      setIsLoading(false);
    }
  };

  const restartExam = () => {
    setExamStarted(false);
    setExamCompleted(false);
    setExamType(null);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setFlaggedQuestions(new Set());
    setTimeRemaining(0);
    setTimerActive(false);
    setReviewMode(false);
    setExamResult(null);
  };

  // Render exam selection screen
  if (!examStarted) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <BackButton />
        
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">CISSP Practice Exams</h1>
          <p className="text-muted-foreground">
            Test your knowledge with realistic CISSP exam simulations
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="border-2 hover:border-primary transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-6 w-6 text-primary" />
                Quick Practice Exam
              </CardTitle>
              <CardDescription>50 questions • 1 hour</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Perfect for focused practice sessions. Tests core concepts across all domains.
              </p>
              <ul className="text-sm space-y-2 text-muted-foreground">
                <li>• 50 multiple-choice questions</li>
                <li>• 60-minute time limit</li>
                <li>• Instant results and explanations</li>
                <li>• Domain performance breakdown</li>
              </ul>
              <Button 
                className="w-full" 
                onClick={() => startExam('short')}
                disabled={isLoading}
              >
                {isLoading ? 'Loading...' : 'Start Quick Exam'}
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-6 w-6 text-yellow-500" />
                Full CISSP Exam
              </CardTitle>
              <CardDescription>125 questions • 3 hours</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Complete CISSP exam simulation. Realistic format and difficulty.
              </p>
              <ul className="text-sm space-y-2 text-muted-foreground">
                <li>• 125 multiple-choice questions</li>
                <li>• 3-hour time limit (like real exam)</li>
                <li>• Comprehensive domain coverage</li>
                <li>• Detailed performance analytics</li>
              </ul>
              <Button 
                className="w-full" 
                variant="default"
                onClick={() => startExam('full')}
                disabled={isLoading}
              >
                {isLoading ? 'Loading...' : 'Start Full Exam'}
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Exam Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li>• Take the exam in a quiet environment without distractions</li>
              <li>• Read each question carefully before selecting an answer</li>
              <li>• Flag questions you're unsure about for review</li>
              <li>• Manage your time - don't spend too long on any one question</li>
              <li>• Review all flagged questions before submitting</li>
              <li>• Passing score is 70% (35/50 for short, 88/125 for full)</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Render results screen
  if (examCompleted && examResult && !reviewMode) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="mb-6">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4">
              {examResult.passed ? (
                <div className="w-24 h-24 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                  <Trophy className="h-12 w-12 text-green-600 dark:text-green-400" />
                </div>
              ) : (
                <div className="w-24 h-24 rounded-full bg-orange-100 dark:bg-orange-900 flex items-center justify-center">
                  <Target className="h-12 w-12 text-orange-600 dark:text-orange-400" />
                </div>
              )}
            </div>
            <CardTitle className="text-3xl">
              {examResult.passed ? 'Congratulations! You Passed!' : 'Keep Studying!'}
            </CardTitle>
            <CardDescription className="text-lg">
              {examResult.passed 
                ? 'You demonstrated strong understanding of CISSP concepts'
                : 'Review the areas below and try again when ready'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold text-primary">{examResult.score}%</div>
                <div className="text-sm text-muted-foreground">Final Score</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600">{examResult.correctAnswers}</div>
                <div className="text-sm text-muted-foreground">Correct</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-600">{examResult.incorrectAnswers}</div>
                <div className="text-sm text-muted-foreground">Incorrect</div>
              </div>
              <div>
                <div className="text-3xl font-bold">{formatTime(examResult.timeSpent)}</div>
                <div className="text-sm text-muted-foreground">Time Spent</div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Domain Performance</h3>
              {examResult.domainBreakdown.map((domain, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{domain.domain}</span>
                    <span className="font-semibold">
                      {domain.correct}/{domain.total} ({domain.percentage}%)
                    </span>
                  </div>
                  <Progress value={domain.percentage} className="h-2" />
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <Button onClick={() => setReviewMode(true)} className="flex-1">
                Review Answers
              </Button>
              <Button onClick={restartExam} variant="outline" className="flex-1">
                Take New Exam
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Render exam/review screen
  const currentQuestion = questions[currentQuestionIndex];
  const answeredCount = Object.keys(userAnswers).length;
  const progress = (answeredCount / questions.length) * 100;
  const userAnswer = userAnswers[currentQuestionIndex];
  const isCorrect = reviewMode && userAnswer === currentQuestion?.correctAnswer;
  const isIncorrect = reviewMode && userAnswer !== undefined && userAnswer !== currentQuestion?.correctAnswer;

  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl">
      {/* Top bar with timer and progress */}
      <div className="bg-card border rounded-lg p-4 mb-6 sticky top-4 z-10 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span className="font-mono font-semibold text-lg">
                {formatTime(timeRemaining)}
              </span>
            </div>
            {!reviewMode && (
              <Badge variant="secondary">
                {answeredCount}/{questions.length} Answered
              </Badge>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            {reviewMode ? (
              <Button onClick={restartExam} size="sm">
                <RotateCcw className="h-4 w-4 mr-2" />
                New Exam
              </Button>
            ) : (
              <>
                <Button onClick={toggleFlag} variant="outline" size="sm">
                  {flaggedQuestions.has(currentQuestionIndex) ? '🚩 Flagged' : 'Flag'}
                </Button>
                <Button onClick={handleSubmitExam} size="sm" disabled={isLoading}>
                  Submit Exam
                </Button>
              </>
            )}
          </div>
        </div>
        <Progress value={progress} className="mt-3 h-2" />
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Question navigator */}
        <Card className="lg:col-span-1 h-fit">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Question Navigator</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 lg:grid-cols-5 gap-2">
              {questions.map((_, index) => {
                const answered = userAnswers[index] !== undefined;
                const flagged = flaggedQuestions.has(index);
                const isCurrent = index === currentQuestionIndex;
                
                let variant: 'default' | 'outline' | 'secondary' = 'outline';
                if (reviewMode) {
                  if (userAnswers[index] === questions[index].correctAnswer) {
                    variant = 'default'; // Green for correct
                  } else if (userAnswers[index] !== undefined) {
                    variant = 'secondary'; // Red for incorrect
                  }
                } else if (isCurrent) {
                  variant = 'default';
                } else if (answered) {
                  variant = 'secondary';
                }
                
                return (
                  <Button
                    key={index}
                    size="sm"
                    variant={variant}
                    className={`relative ${isCurrent ? 'ring-2 ring-primary' : ''}`}
                    onClick={() => goToQuestion(index)}
                  >
                    {index + 1}
                    {flagged && <span className="absolute -top-1 -right-1">🚩</span>}
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Question display */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">
                Question {currentQuestionIndex + 1} of {questions.length}
              </CardTitle>
              <Badge>{currentQuestion?.domain}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-lg leading-relaxed">{currentQuestion?.question}</p>

            <div className="space-y-3">
              {currentQuestion?.options.map((option, index) => {
                const isSelected = userAnswer === index;
                const isCorrectOption = index === currentQuestion.correctAnswer;
                
                let className = 'p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-primary';
                
                if (reviewMode) {
                  if (isCorrectOption) {
                    className += ' border-green-500 bg-green-50 dark:bg-green-950';
                  } else if (isSelected && !isCorrectOption) {
                    className += ' border-red-500 bg-red-50 dark:bg-red-950';
                  }
                } else if (isSelected) {
                  className += ' border-primary bg-primary/10';
                }
                
                return (
                  <div
                    key={index}
                    className={className}
                    onClick={() => !reviewMode && handleAnswerSelect(index)}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-semibold min-w-[24px]">{String.fromCharCode(65 + index)}.</span>
                      <span className="flex-1">{option}</span>
                      {reviewMode && isCorrectOption && (
                        <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                      )}
                      {reviewMode && isSelected && !isCorrectOption && (
                        <XCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {reviewMode && currentQuestion && (
              <Alert className={isCorrect ? 'border-green-500' : 'border-orange-500'}>
                <AlertDescription>
                  <div className="font-semibold mb-2">
                    {isCorrect ? '✅ Correct!' : '⚠️ Incorrect'}
                  </div>
                  <div className="text-sm">
                    <strong>Explanation:</strong> {currentQuestion.explanation}
                  </div>
                </AlertDescription>
              </Alert>
            )}

            <div className="flex justify-between pt-4">
              <Button
                variant="outline"
                onClick={() => goToQuestion(Math.max(0, currentQuestionIndex - 1))}
                disabled={currentQuestionIndex === 0}
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
              <Button
                variant="outline"
                onClick={() => goToQuestion(Math.min(questions.length - 1, currentQuestionIndex + 1))}
                disabled={currentQuestionIndex === questions.length - 1}
              >
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
