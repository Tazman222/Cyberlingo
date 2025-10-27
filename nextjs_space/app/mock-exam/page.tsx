
import { Suspense } from 'react';
import MockExamClient from './mock-exam-client';
import { Skeleton } from '@/components/ui/skeleton';

export const metadata = {
  title: 'CISSP Practice Exams | Cyberlingo',
  description: 'Test your CISSP knowledge with realistic practice exams'
};

export default function MockExamPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-8"><Skeleton className="h-96 w-full" /></div>}>
      <MockExamClient />
    </Suspense>
  );
}
