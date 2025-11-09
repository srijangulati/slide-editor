'use client';

import SlideEditor from '@/components/SlideEditor';

export default function EditorPage({ params }: { params: { documentId: string } }) {
  const { documentId } = params;
  
  return <SlideEditor documentId={documentId} />;
}

