
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { LessonViewer } from './lesson-viewer';

export default async function LessonPage({
  params,
}: {
  params: { domainSlug: string; lessonId: string };
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/');
  }

  return <LessonViewer domainSlug={params.domainSlug} lessonId={params.lessonId} />;
}
