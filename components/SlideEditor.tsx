'use client';

import { useState, useEffect } from 'react';
import * as Y from 'yjs';
import SlideCanvas from './SlideCanvas';
import { useYjsDocument } from '@/hooks/useYjsDocument';

interface SlideEditorProps {
  documentId: string;
  initialSlideIndex?: number;
  singleSlideMode?: boolean;
}

export default function SlideEditor({
  documentId,
  initialSlideIndex = 0,
  singleSlideMode = false,
}: SlideEditorProps) {
  const { doc, provider, synced, undo, redo, canUndo, canRedo } = useYjsDocument(documentId);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(initialSlideIndex);
  const [slideCount, setSlideCount] = useState(0);
  const [showShareMenu, setShowShareMenu] = useState(false);

  useEffect(() => {
    if (!doc) return;

    const ySlides = doc.getArray('slides');

    const updateSlideCount = () => {
      setSlideCount(ySlides.length);
    };

    updateSlideCount();
    ySlides.observe(updateSlideCount);

    return () => {
      ySlides.unobserve(updateSlideCount);
    };
  }, [doc]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if ((e.metaKey || e.ctrlKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  const addSlide = () => {
    if (!doc) return;

    const ySlides = doc.getArray('slides');
    
    doc.transact(() => {
      const newSlide = new Y.Map();
      newSlide.set('id', String(ySlides.length + 1));
      newSlide.set('elements', new Y.Array());
      ySlides.push([newSlide]);
    }, doc.clientID);

    setCurrentSlideIndex(ySlides.length);
  };

  const deleteSlide = () => {
    if (!doc || slideCount <= 1) return;

    const ySlides = doc.getArray('slides');
    
    doc.transact(() => {
      ySlides.delete(currentSlideIndex, 1);
    }, doc.clientID);

    if (currentSlideIndex >= slideCount - 1) {
      setCurrentSlideIndex(Math.max(0, currentSlideIndex - 1));
    }
  };

  const getCurrentSlideShareUrl = () => {
    const baseUrl = window.location.origin;
    return `${baseUrl}/editor/${documentId}/${currentSlideIndex}`;
  };

  const getAllSlidesShareUrl = () => {
    const baseUrl = window.location.origin;
    return `${baseUrl}/editor/${documentId}`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Link copied to clipboard!');
  };

  if (!doc || !synced) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '18px',
        color: '#666'
      }}>
        Connecting to collaboration server...
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* Header */}
      <div
        style={{
          background: '#1976D2',
          color: 'white',
          padding: '12px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h1 style={{ fontSize: '20px', fontWeight: '600' }}>
          Collaborative Slide Editor
        </h1>
        
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button
            onClick={undo}
            disabled={!canUndo}
            style={{
              padding: '6px 12px',
              background: canUndo ? 'white' : '#ccc',
              color: canUndo ? '#1976D2' : '#666',
              border: 'none',
              borderRadius: '4px',
              cursor: canUndo ? 'pointer' : 'not-allowed',
              fontSize: '14px',
            }}
          >
            Undo
          </button>
          
          <button
            onClick={redo}
            disabled={!canRedo}
            style={{
              padding: '6px 12px',
              background: canRedo ? 'white' : '#ccc',
              color: canRedo ? '#1976D2' : '#666',
              border: 'none',
              borderRadius: '4px',
              cursor: canRedo ? 'pointer' : 'not-allowed',
              fontSize: '14px',
            }}
          >
            Redo
          </button>

          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowShareMenu(!showShareMenu)}
              style={{
                padding: '6px 12px',
                background: 'white',
                color: '#1976D2',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              Share
            </button>

            {showShareMenu && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '8px',
                  background: 'white',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  padding: '12px',
                  minWidth: '300px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                  zIndex: 1000,
                }}
              >
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '6px' }}>
                    Share Current Slide
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="text"
                      value={getCurrentSlideShareUrl()}
                      readOnly
                      style={{
                        flex: 1,
                        padding: '6px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '12px',
                        color: '#666',
                      }}
                    />
                    <button
                      onClick={() => copyToClipboard(getCurrentSlideShareUrl())}
                      style={{
                        padding: '6px 12px',
                        background: '#1976D2',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px',
                      }}
                    >
                      Copy
                    </button>
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '6px' }}>
                    Share All Slides
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="text"
                      value={getAllSlidesShareUrl()}
                      readOnly
                      style={{
                        flex: 1,
                        padding: '6px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '12px',
                        color: '#666',
                      }}
                    />
                    <button
                      onClick={() => copyToClipboard(getAllSlidesShareUrl())}
                      style={{
                        padding: '6px 12px',
                        background: '#1976D2',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px',
                      }}
                    >
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Slide Navigation */}
      {!singleSlideMode && (
        <div
          style={{
            background: 'white',
            borderBottom: '1px solid #ddd',
            padding: '12px 20px',
            display: 'flex',
            gap: '10px',
            alignItems: 'center',
          }}
        >
          <button
            onClick={() => setCurrentSlideIndex(Math.max(0, currentSlideIndex - 1))}
            disabled={currentSlideIndex === 0}
            style={{
              padding: '6px 12px',
              background: currentSlideIndex === 0 ? '#f0f0f0' : '#2196F3',
              color: currentSlideIndex === 0 ? '#999' : 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: currentSlideIndex === 0 ? 'not-allowed' : 'pointer',
              fontSize: '14px',
            }}
          >
            Previous
          </button>

          <span style={{ fontSize: '14px', color: '#666' }}>
            Slide {currentSlideIndex + 1} of {slideCount}
          </span>

          <button
            onClick={() => setCurrentSlideIndex(Math.min(slideCount - 1, currentSlideIndex + 1))}
            disabled={currentSlideIndex === slideCount - 1}
            style={{
              padding: '6px 12px',
              background: currentSlideIndex === slideCount - 1 ? '#f0f0f0' : '#2196F3',
              color: currentSlideIndex === slideCount - 1 ? '#999' : 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: currentSlideIndex === slideCount - 1 ? 'not-allowed' : 'pointer',
              fontSize: '14px',
            }}
          >
            Next
          </button>

          <button
            onClick={addSlide}
            style={{
              padding: '6px 12px',
              background: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px',
              marginLeft: 'auto',
            }}
          >
            + New Slide
          </button>

          <button
            onClick={deleteSlide}
            disabled={slideCount <= 1}
            style={{
              padding: '6px 12px',
              background: slideCount <= 1 ? '#f0f0f0' : '#f44336',
              color: slideCount <= 1 ? '#999' : 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: slideCount <= 1 ? 'not-allowed' : 'pointer',
              fontSize: '14px',
            }}
          >
            Delete Slide
          </button>
        </div>
      )}

      {/* Slide Canvas */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <SlideCanvas doc={doc} slideIndex={currentSlideIndex} />
      </div>
    </div>
  );
}

