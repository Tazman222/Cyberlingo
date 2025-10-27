
'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { RotateCcw, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import type { Flashcard } from '@/lib/flashcards';

interface FlashcardViewerProps {
  flashcards: Flashcard[];
  onComplete?: () => void;
}

export function FlashcardViewer({ flashcards, onComplete }: FlashcardViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [reviewedCards, setReviewedCards] = useState<Set<number>>(new Set());

  if (flashcards.length === 0) {
    return (
      <Card className="glass-card rounded-xl p-8 text-center">
        <p className="text-white/70">No flashcards available for this domain yet.</p>
      </Card>
    );
  }

  const currentCard = flashcards[currentIndex];
  const progress = (reviewedCards.size / flashcards.length) * 100;
  const allReviewed = reviewedCards.size === flashcards.length;

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    if (!isFlipped) {
      setReviewedCards(new Set([...reviewedCards, currentIndex]));
    }
  };

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % flashcards.length);
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setReviewedCards(new Set());
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'hard': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="glass rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-white/70">
            Card {currentIndex + 1} of {flashcards.length}
          </span>
          <span className="text-sm text-white/70">
            {reviewedCards.size} reviewed
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Flashcard */}
      <div 
        className="relative h-80 cursor-pointer perspective-1000"
        onClick={handleFlip}
      >
        <div 
          className={`absolute inset-0 transition-transform duration-500 transform-style-3d ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front */}
          <Card className={`glass-card rounded-xl p-8 h-full flex flex-col justify-between backface-hidden ${
            isFlipped ? 'hidden' : ''
          }`}>
            <div>
              <div className="flex items-center justify-between mb-4">
                <Badge className={getDifficultyColor(currentCard.difficulty)}>
                  {currentCard.difficulty}
                </Badge>
                <Badge className="glass text-cyan-400 border-cyan-500/30">
                  {currentCard.category}
                </Badge>
              </div>
              <div className="flex-1 flex items-center justify-center text-center mt-8">
                <h3 className="text-2xl font-semibold text-white leading-relaxed">
                  {currentCard.front}
                </h3>
              </div>
            </div>
            <p className="text-center text-sm text-white/50 mt-4">
              Click to reveal answer
            </p>
          </Card>

          {/* Back */}
          <Card className={`glass-card rounded-xl p-8 h-full flex flex-col justify-between backface-hidden rotate-y-180 ${
            !isFlipped ? 'hidden' : ''
          }`}>
            <div>
              <div className="flex items-center justify-between mb-4">
                <Badge className="glass text-purple-400 border-purple-500/30">
                  Answer
                </Badge>
                <CheckCircle2 className="h-5 w-5 text-green-400" />
              </div>
              <div className="flex-1 flex items-center justify-center text-center mt-8">
                <p className="text-lg text-white/90 leading-relaxed">
                  {currentCard.back}
                </p>
              </div>
            </div>
            <p className="text-center text-sm text-white/50 mt-4">
              Click to return to question
            </p>
          </Card>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <Button
          onClick={handlePrevious}
          variant="outline"
          className="glass-button"
          disabled={flashcards.length <= 1}
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>

        {allReviewed && onComplete && (
          <Button
            onClick={() => {
              handleReset();
              onComplete();
            }}
            className="btn-cyber-success"
          >
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Complete Review
          </Button>
        )}

        {!allReviewed && (
          <Button
            onClick={handleReset}
            variant="outline"
            className="glass-button"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
        )}

        <Button
          onClick={handleNext}
          variant="outline"
          className="glass-button"
          disabled={flashcards.length <= 1}
        >
          Next
          <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>

      {/* Completion Message */}
      {allReviewed && (
        <Card className="glass-card rounded-xl p-6 text-center border-green-500/30">
          <CheckCircle2 className="h-12 w-12 text-green-400 mx-auto mb-3" />
          <h3 className="text-xl font-semibold text-white mb-2">
            🎉 All Cards Reviewed!
          </h3>
          <p className="text-white/70">
            Great job! You've reviewed all {flashcards.length} flashcards in this set.
          </p>
        </Card>
      )}
    </div>
  );
}

