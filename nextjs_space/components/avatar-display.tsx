
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTTS } from '@/lib/tts';
import { cn } from '@/lib/utils';

interface Avatar {
  id: string;
  name: string;
  displayName: string;
  role: string;
  specialization: string;
  imageUrl: string;
  voiceSettings: {
    pitch: number;
    rate: number;
    voice: string;
  };
  personality: {
    catchphrases: string[];
    encouragements: string[];
    corrections: string[];
  };
}

interface AvatarDisplayProps {
  avatar: Avatar;
  message?: string;
  isActive?: boolean;
  showSpeechBubble?: boolean;
  className?: string;
  onSpeak?: (message: string) => void;
}

export function AvatarDisplay({
  avatar,
  message,
  isActive = false,
  showSpeechBubble = false,
  className,
  onSpeak
}: AvatarDisplayProps) {
  const { speak, isSpeaking, stop } = useTTS();
  const [currentMessage, setCurrentMessage] = useState(message);

  useEffect(() => {
    setCurrentMessage(message);
  }, [message]);

  const handleSpeak = () => {
    if (currentMessage) {
      if (isSpeaking) {
        stop();
      } else {
        speak(currentMessage, avatar.voiceSettings);
        onSpeak?.(currentMessage);
      }
    }
  };

  return (
    <motion.div
      className={cn(
        "relative flex flex-col items-center",
        isActive && "animate-pulse",
        className
      )}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Avatar Image */}
      <motion.div
        className={cn(
          "relative w-24 h-24 rounded-full overflow-hidden border-2",
          isActive 
            ? "border-cyan-400 shadow-lg shadow-cyan-400/30 cyber-glow" 
            : "border-white/20"
        )}
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <div className="relative w-full h-full bg-gradient-to-br from-slate-800 to-slate-900">
          <Image
            src={avatar.imageUrl}
            alt={avatar.displayName}
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>
      </motion.div>

      {/* Avatar Name */}
      <div className="mt-2 text-center">
        <h3 className="text-sm font-medium text-white">{avatar.displayName}</h3>
        <p className="text-xs text-white/60">{avatar.role}</p>
      </div>

      {/* Speech Bubble */}
      {showSpeechBubble && currentMessage && (
        <motion.div
          className="absolute -top-16 left-1/2 transform -translate-x-1/2 w-64"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
        >
          <div className="bg-slate-800/90 border border-white/20 rounded-lg p-3 shadow-xl backdrop-blur-sm">
            <div className="flex items-start space-x-2">
              <p className="text-sm text-white flex-1">{currentMessage}</p>
              {currentMessage && (
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 w-6 p-0 text-cyan-400 hover:text-cyan-300"
                  onClick={handleSpeak}
                >
                  {isSpeaking ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                </Button>
              )}
            </div>
            {/* Speech bubble arrow */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2">
              <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-800/90"></div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

// Avatar selector component
interface AvatarSelectorProps {
  avatars: Avatar[];
  selectedAvatar: Avatar;
  onSelect: (avatar: Avatar) => void;
  className?: string;
}

export function AvatarSelector({
  avatars,
  selectedAvatar,
  onSelect,
  className
}: AvatarSelectorProps) {
  return (
    <div className={cn("flex space-x-4 justify-center", className)}>
      {avatars.map((avatar) => (
        <motion.button
          key={avatar.id}
          onClick={() => onSelect(avatar)}
          className={cn(
            "relative w-16 h-16 rounded-full overflow-hidden border-2 transition-all",
            selectedAvatar.id === avatar.id
              ? "border-cyan-400 shadow-lg shadow-cyan-400/30 scale-110"
              : "border-white/20 hover:border-white/40"
          )}
          whileHover={{ scale: selectedAvatar.id === avatar.id ? 1.1 : 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="relative w-full h-full bg-gradient-to-br from-slate-800 to-slate-900">
            <Image
              src={avatar.imageUrl}
              alt={avatar.displayName}
              fill
              className="object-cover"
              sizes="64px"
            />
          </div>
          {selectedAvatar.id === avatar.id && (
            <div className="absolute inset-0 bg-cyan-400/20 rounded-full" />
          )}
        </motion.button>
      ))}
    </div>
  );
}
