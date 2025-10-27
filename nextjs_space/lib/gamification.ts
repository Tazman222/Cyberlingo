
// XP and Level calculations
export function calculateLevel(xp: number): number {
  // Level formula: Each level requires exponentially more XP
  // Level 1: 0 XP, Level 2: 100 XP, Level 3: 250 XP, etc.
  if (xp < 100) return 1;
  return Math.floor(1 + Math.sqrt(xp / 50));
}

export function getXPForLevel(level: number): number {
  if (level <= 1) return 0;
  return Math.pow(level - 1, 2) * 50;
}

export function getXPForNextLevel(level: number): number {
  return getXPForLevel(level + 1);
}

// Achievement types and their requirements
export const ACHIEVEMENT_TYPES = {
  // Streak achievements
  STREAK_3: { id: 'streak_3', title: 'Getting Started', description: 'Complete 3 days in a row', xpReward: 50 },
  STREAK_7: { id: 'streak_7', title: 'Dedicated Learner', description: 'Complete 7 days in a row', xpReward: 150 },
  STREAK_14: { id: 'streak_14', title: 'Cyber Consistent', description: 'Complete 14 days in a row', xpReward: 300 },
  STREAK_30: { id: 'streak_30', title: 'Security Champion', description: 'Complete 30 days in a row', xpReward: 750 },
  STREAK_100: { id: 'streak_100', title: 'Cyberlingo Legend', description: 'Complete 100 days in a row', xpReward: 2000 },

  // Lesson achievements
  FIRST_LESSON: { id: 'first_lesson', title: 'First Steps', description: 'Complete your first lesson', xpReward: 25 },
  LESSONS_10: { id: 'lessons_10', title: 'Quick Learner', description: 'Complete 10 lessons', xpReward: 100 },
  LESSONS_50: { id: 'lessons_50', title: 'Knowledge Seeker', description: 'Complete 50 lessons', xpReward: 500 },
  LESSONS_100: { id: 'lessons_100', title: 'Study Master', description: 'Complete 100 lessons', xpReward: 1000 },

  // Domain achievements
  DOMAIN_COMPLETE: { id: 'domain_complete', title: 'Domain Expert', description: 'Complete all lessons in a domain', xpReward: 200 },
  ALL_DOMAINS: { id: 'all_domains', title: 'CISSP Ready', description: 'Complete all CISSP domains', xpReward: 2500 },

  // Accuracy achievements
  ACCURACY_80: { id: 'accuracy_80', title: 'Sharp Shooter', description: 'Maintain 80% accuracy over 50 questions', xpReward: 200 },
  ACCURACY_90: { id: 'accuracy_90', title: 'Precision Expert', description: 'Maintain 90% accuracy over 100 questions', xpReward: 500 },
  ACCURACY_95: { id: 'accuracy_95', title: 'Near Perfect', description: 'Maintain 95% accuracy over 200 questions', xpReward: 1000 },

  // Speed achievements
  SPEED_DEMON: { id: 'speed_demon', title: 'Speed Demon', description: 'Answer 20 questions correctly in under 2 minutes', xpReward: 300 },
  FLASH_CARDS_50: { id: 'flash_cards_50', title: 'Memory Master', description: 'Review 50 flashcards in one session', xpReward: 150 },

  // Special achievements
  NIGHT_OWL: { id: 'night_owl', title: 'Night Owl', description: 'Study between 11 PM and 5 AM', xpReward: 100 },
  EARLY_BIRD: { id: 'early_bird', title: 'Early Bird', description: 'Study between 5 AM and 8 AM', xpReward: 100 },
  WEEKEND_WARRIOR: { id: 'weekend_warrior', title: 'Weekend Warrior', description: 'Study on both weekend days', xpReward: 100 },
};

// Check if user earned any new achievements
export function checkAchievements(userStats: any, studySessions: any[]): string[] {
  const newAchievements: string[] = [];
  const existingAchievements = userStats.achievements?.map((a: any) => a.badgeType) || [];

  // Streak achievements
  if (userStats.currentStreak >= 3 && !existingAchievements.includes('streak_3')) {
    newAchievements.push('streak_3');
  }
  if (userStats.currentStreak >= 7 && !existingAchievements.includes('streak_7')) {
    newAchievements.push('streak_7');
  }
  if (userStats.currentStreak >= 14 && !existingAchievements.includes('streak_14')) {
    newAchievements.push('streak_14');
  }
  if (userStats.currentStreak >= 30 && !existingAchievements.includes('streak_30')) {
    newAchievements.push('streak_30');
  }
  if (userStats.currentStreak >= 100 && !existingAchievements.includes('streak_100')) {
    newAchievements.push('streak_100');
  }

  // Lesson achievements
  if (userStats.lessonsCompleted >= 1 && !existingAchievements.includes('first_lesson')) {
    newAchievements.push('first_lesson');
  }
  if (userStats.lessonsCompleted >= 10 && !existingAchievements.includes('lessons_10')) {
    newAchievements.push('lessons_10');
  }
  if (userStats.lessonsCompleted >= 50 && !existingAchievements.includes('lessons_50')) {
    newAchievements.push('lessons_50');
  }
  if (userStats.lessonsCompleted >= 100 && !existingAchievements.includes('lessons_100')) {
    newAchievements.push('lessons_100');
  }

  // Accuracy achievements
  if (userStats.questionsAnswered >= 50 && userStats.accuracyRate >= 0.8 && !existingAchievements.includes('accuracy_80')) {
    newAchievements.push('accuracy_80');
  }
  if (userStats.questionsAnswered >= 100 && userStats.accuracyRate >= 0.9 && !existingAchievements.includes('accuracy_90')) {
    newAchievements.push('accuracy_90');
  }
  if (userStats.questionsAnswered >= 200 && userStats.accuracyRate >= 0.95 && !existingAchievements.includes('accuracy_95')) {
    newAchievements.push('accuracy_95');
  }

  return newAchievements;
}

// Calculate XP for different actions
export function calculateXPReward(action: string, difficulty?: string, accuracy?: number): number {
  const baseXP = {
    lesson_complete: 50,
    question_correct: 10,
    question_incorrect: 2,
    flashcard_review: 5,
    streak_day: 25,
    domain_complete: 200,
    practice_session: 30
  };

  let xp = baseXP[action as keyof typeof baseXP] || 0;

  // Difficulty multiplier
  if (difficulty) {
    const multipliers = { easy: 1, medium: 1.2, hard: 1.5 };
    xp *= multipliers[difficulty as keyof typeof multipliers] || 1;
  }

  // Accuracy bonus
  if (accuracy !== undefined) {
    if (accuracy >= 0.9) xp *= 1.5;
    else if (accuracy >= 0.8) xp *= 1.2;
  }

  return Math.round(xp);
}

// Streak calculation utilities
export function isStreakActive(lastLogin: Date): boolean {
  const now = new Date();
  const diffHours = (now.getTime() - lastLogin.getTime()) / (1000 * 60 * 60);
  return diffHours <= 48; // 2-day grace period
}

export function shouldIncrementStreak(lastLogin: Date): boolean {
  const now = new Date();
  const lastLoginDate = new Date(lastLogin.getFullYear(), lastLogin.getMonth(), lastLogin.getDate());
  const currentDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = (currentDate.getTime() - lastLoginDate.getTime()) / (1000 * 60 * 60 * 24);
  
  return diffDays === 1;
}

export function resetStreak(lastLogin: Date): boolean {
  const now = new Date();
  const diffHours = (now.getTime() - lastLogin.getTime()) / (1000 * 60 * 60);
  return diffHours > 48;
}
