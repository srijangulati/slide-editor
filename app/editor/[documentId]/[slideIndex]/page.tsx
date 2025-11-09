'use client';

import SlideEditor from '@/components/SlideEditor';

export default function SingleSlidePage({
  params,
}: {
  params: { documentId: string; slideIndex: string };
}) {
  const { documentId, slideIndex } = params;
  
  return (
    <SlideEditor
      documentId={documentId}
      initialSlideIndex={parseInt(slideIndex, 10)}
      singleSlideMode={true}
    />
  );
}

