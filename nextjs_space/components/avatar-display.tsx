
'use client';

import Image from 'next/image';
import { Avatar } from '@/lib/avatars';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';

interface AvatarDisplayProps {
  avatar: Avatar;
  message?: string;
  showDetails?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function AvatarDisplay({ 
  avatar, 
  message, 
  showDetails = true,
  size = 'md' 
}: AvatarDisplayProps) {
  const sizeClasses = {
    sm: 'h-16 w-16',
    md: 'h-24 w-24',
    lg: 'h-32 w-32'
  };

  const getMessage = () => {
    if (message) return message;
    const phrases = avatar.personality.catchphrases;
    return phrases[Math.floor(Math.random() * phrases.length)];
  };

  return (
    <Card className="glass-card border-white/10 p-6 mb-6">
      <div className="flex items-start gap-4">
        {/* Avatar Image */}
        <div className={`relative ${sizeClasses[size]} flex-shrink-0`}>
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full blur-xl" />
          <div className="relative h-full w-full rounded-full overflow-hidden border-2 border-cyan-400/50 shadow-lg">
            <Image
              src={avatar.imageUrl}
              alt={avatar.displayName}
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full p-1">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
        </div>

        {/* Avatar Info */}
        <div className="flex-1">
          {showDetails && (
            <>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold text-white">{avatar.displayName}</h3>
                <Badge variant="outline" className="border-cyan-400/30 text-cyan-400">
                  {avatar.role}
                </Badge>
              </div>
              <p className="text-white/60 text-sm mb-3">{avatar.specialization}</p>
            </>
          )}
          
          {/* Message Bubble */}
          <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/20 rounded-lg p-4">
            <p className="text-white/90 italic">"{getMessage()}"</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
