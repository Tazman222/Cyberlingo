
'use client';

import { HelpCircle } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface HelpTooltipProps {
  content: string;
  className?: string;
}

export function HelpTooltip({ content, className = '' }: HelpTooltipProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span 
            className={`inline-flex items-center text-white/50 hover:text-white/80 transition-colors cursor-help ${className}`}
            role="button"
            tabIndex={0}
            aria-label="Help information"
          >
            <HelpCircle className="h-4 w-4" />
          </span>
        </TooltipTrigger>
        <TooltipContent className="glass-strong border-white/10 max-w-xs">
          <p className="text-sm text-white/90">{content}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
