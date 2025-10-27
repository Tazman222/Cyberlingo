
'use client';

import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';

const Navigation = dynamic(() => import('./navigation').then(mod => ({ default: mod.Navigation })), {
  ssr: false,
  loading: () => (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/20 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-cyan-400" />
        </div>
      </div>
    </nav>
  )
});

export function ClientNavigation() {
  return <Navigation />;
}
