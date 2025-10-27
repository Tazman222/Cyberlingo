
'use client';

import { useState, useEffect } from 'react';

interface VoiceSettings {
  pitch: number;
  rate: number;
  voice: string;
}

export function useTTS() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const loadVoices = () => {
        const availableVoices = speechSynthesis.getVoices();
        setVoices(availableVoices);
      };

      loadVoices();
      speechSynthesis.onvoiceschanged = loadVoices;

      return () => {
        speechSynthesis.onvoiceschanged = null;
      };
    }
  }, []);

  const speak = (text: string, settings?: VoiceSettings) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      console.warn('Speech synthesis not supported');
      return;
    }

    // Stop any current speech
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    if (settings) {
      utterance.pitch = settings.pitch || 1;
      utterance.rate = settings.rate || 1;
      
      // Find voice by name
      const selectedVoice = voices.find(voice => 
        voice.name.toLowerCase().includes(settings.voice?.toLowerCase() || '')
      );
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    speechSynthesis.speak(utterance);
  };

  const stop = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const getVoiceByGender = (preferredGender: 'male' | 'female'): SpeechSynthesisVoice | null => {
    const genderVoices = voices.filter(voice => {
      const name = voice.name.toLowerCase();
      if (preferredGender === 'female') {
        return name.includes('female') || name.includes('woman') || 
               name.includes('samantha') || name.includes('karen') ||
               name.includes('victoria') || name.includes('allison');
      } else {
        return name.includes('male') || name.includes('man') ||
               name.includes('alex') || name.includes('daniel') ||
               name.includes('thomas') || name.includes('fred');
      }
    });
    
    return genderVoices[0] || voices[0] || null;
  };

  return {
    speak,
    stop,
    isSpeaking,
    voices,
    getVoiceByGender
  };
}

// Avatar-specific TTS configurations
export const avatarVoiceConfigs = {
  'cyra-shield': {
    pitch: 1.2,
    rate: 0.9,
    voice: 'female',
    encouragements: [
      "Great job! Your defenses are getting stronger!",
      "Excellent work on that security concept!",
      "You're building solid cybersecurity foundations!"
    ],
    corrections: [
      "Not quite right, but let's learn from this together.",
      "Close! Let me help you understand this better.",
      "Every mistake is a learning opportunity in cybersecurity."
    ]
  },
  'hex-raptor': {
    pitch: 0.8,
    rate: 1.1,
    voice: 'male',
    encouragements: [
      "Nice attack vector analysis!",
      "You're thinking like a penetration tester now!",
      "Sharp thinking on that vulnerability assessment!"
    ],
    corrections: [
      "Think like an attacker - what would they try next?",
      "Good attempt, but attackers are more creative than that.",
      "Let's approach this from a threat actor's perspective."
    ]
  },
  'byte-sage': {
    pitch: 0.9,
    rate: 0.8,
    voice: 'male',
    encouragements: [
      "Wise decision on that risk assessment!",
      "Your governance understanding is developing well!",
      "Excellent policy interpretation!"
    ],
    corrections: [
      "Consider the broader organizational impact here.",
      "Think about the risk management framework.",
      "Let's examine the compliance implications together."
    ]
  },
  'packet-phantom': {
    pitch: 1.0,
    rate: 1.0,
    voice: 'neutral',
    encouragements: [
      "Precise network analysis!",
      "Your protocol understanding is solid!",
      "Network security concepts mastered!"
    ],
    corrections: [
      "Analyze the network flow more carefully.",
      "Consider the OSI layer implications.",
      "Think about the packet inspection process."
    ]
  },
  'cipher-nova': {
    pitch: 1.3,
    rate: 0.95,
    voice: 'female',
    encouragements: [
      "Brilliant cryptographic reasoning!",
      "Your identity management logic is sound!",
      "Mysterious and correct - perfect!"
    ],
    corrections: [
      "The cryptographic puzzle has more layers...",
      "Identity verification requires deeper thought.",
      "Unlock the secrets step by step."
    ]
  }
};
