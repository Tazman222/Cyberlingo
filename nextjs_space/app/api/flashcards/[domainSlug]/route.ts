
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { flashcardsData } from '@/lib/flashcards';

export async function GET(
  request: NextRequest,
  { params }: { params: { domainSlug: string } }
) {
  try {
    const session = await getServerSession();
    
    if (!session?.user?.email) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { domainSlug } = params;
    const flashcards = flashcardsData.filter(fc => fc.domainId === domainSlug);

    return NextResponse.json({ flashcards });
  } catch (error) {
    console.error('Error fetching flashcards:', error);
    return NextResponse.json(
      { error: 'Failed to fetch flashcards' },
      { status: 500 }
    );
  }
}

