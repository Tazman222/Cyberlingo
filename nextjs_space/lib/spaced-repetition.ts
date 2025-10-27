
/**
 * SM-2 Algorithm Implementation for Spaced Repetition
 * Based on SuperMemo 2 algorithm
 * 
 * Quality ratings (0-5):
 * 0 - Complete blackout
 * 1 - Incorrect response, correct answer seemed easy to recall
 * 2 - Incorrect response, correct answer seemed hard to recall
 * 3 - Correct response recalled with serious difficulty
 * 4 - Correct response after hesitation
 * 5 - Perfect response
 */

export interface SRSCardData {
  easeFactor: number;
  interval: number; // days
  repetitions: number;
  nextReviewDate: Date;
  lastReviewed: Date | null;
}

export interface SRSUpdateResult {
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReviewDate: Date;
}

/**
 * Calculate next review based on quality of recall (0-5)
 */
export function calculateNextReview(
  card: SRSCardData,
  quality: number
): SRSUpdateResult {
  // Validate quality (0-5)
  if (quality < 0 || quality > 5) {
    throw new Error('Quality must be between 0 and 5');
  }

  let { easeFactor, interval, repetitions } = card;

  // If quality < 3, reset repetitions and interval
  if (quality < 3) {
    repetitions = 0;
    interval = 1;
  } else {
    // Update ease factor
    easeFactor = Math.max(
      1.3,
      easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    );

    // Update interval based on repetitions
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }

    repetitions++;
  }

  // Calculate next review date
  const nextReviewDate = new Date();
  nextReviewDate.setDate(nextReviewDate.getDate() + interval);

  return {
    easeFactor,
    interval,
    repetitions,
    nextReviewDate,
  };
}

/**
 * Get cards due for review
 */
export function getDueCards<T extends { nextReviewDate: Date }>(
  cards: T[]
): T[] {
  const now = new Date();
  return cards.filter((card) => new Date(card.nextReviewDate) <= now);
}

/**
 * Initialize a new SRS card
 */
export function initializeSRSCard(): Omit<SRSCardData, 'lastReviewed'> & {
  lastReviewed: null;
} {
  const nextReviewDate = new Date();
  nextReviewDate.setDate(nextReviewDate.getDate() + 1); // First review tomorrow

  return {
    easeFactor: 2.5,
    interval: 1,
    repetitions: 0,
    nextReviewDate,
    lastReviewed: null,
  };
}
