
'use client';

import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { useState, useEffect } from 'react';

interface CyberMascotProps {
  message?: string;
  variant?: 'default' | 'compact' | 'large';
  showRandomMessage?: boolean;
}

const motivationalMessages = [
  "Ready to become a cyber expert? Let's go! 🚀",
  "Keep that streak going! You're doing amazing! 🔥",
  "Every lesson brings you closer to CISSP! 💪",
  "You've got this! I believe in you! ⭐",
  "Learning is your superpower! 🦸",
  "Let's level up your cybersecurity skills! 🎯",
  "One step at a time, you're making progress! 🌟",
  "Consistency is key to mastery! Keep going! 🗝️",
];

export function CyberMascot({ 
  message, 
  variant = 'default',
  showRandomMessage = false 
}: CyberMascotProps) {
  const [displayMessage, setDisplayMessage] = useState(message || motivationalMessages[0]);

  useEffect(() => {
    if (showRandomMessage && !message) {
      const randomIndex = Math.floor(Math.random() * motivationalMessages.length);
      setDisplayMessage(motivationalMessages[randomIndex]);
    }
  }, [showRandomMessage, message]);

  const sizes = {
    compact: { container: 'h-12 w-12', image: 'h-12 w-12' },
    default: { container: 'h-16 w-16', image: 'h-16 w-16' },
    large: { container: 'h-24 w-24', image: 'h-24 w-24' },
  };

  const size = sizes[variant];

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-3">
        <div className={`relative ${size.image} flex-shrink-0 animate-bounce-slow`}>
          <Image
            src="/avatar-cyber.png"
            alt="Cyber"
            fill
            className="object-contain drop-shadow-lg"
          />
        </div>
        {displayMessage && (
          <div className="flex-1">
            <p className="text-sm text-white/70">{displayMessage}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <Card className="glass-card border-cyan-400/30 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 p-6">
      <div className="flex items-center gap-4">
        <div className={`relative ${size.image} flex-shrink-0 animate-bounce-slow`}>
          <Image
            src="/avatar-cyber.png"
            alt="Cyber"
            fill
            className="object-contain drop-shadow-lg"
          />
        </div>
        <div>
          <h3 className="text-white font-bold text-lg mb-1">Hey, it's Cyber!</h3>
          <p className="text-sm text-white/70">{displayMessage}</p>
        </div>
      </div>
    </Card>
  );
}
