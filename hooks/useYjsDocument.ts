'use client';

import { useEffect, useState, useRef } from 'react';
import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';
import { createYjsProvider } from '@/lib/yjs-provider';

export function useYjsDocument(documentId: string) {
  const [doc, setDoc] = useState<Y.Doc | null>(null);
  const [provider, setProvider] = useState<WebsocketProvider | null>(null);
  const [synced, setSynced] = useState(false);
  const undoManagerRef = useRef<Y.UndoManager | null>(null);

  useEffect(() => {
    const { doc: yjsDoc, provider: yjsProvider } = createYjsProvider(documentId);
    
    setDoc(yjsDoc);
    setProvider(yjsProvider);

    // Listen for sync events
    const handleSync = (synced: boolean) => {
      setSynced(synced);
    };

    yjsProvider.on('sync', handleSync);

    // Initialize the document structure if it doesn't exist
    yjsProvider.on('synced', () => {
      const ySlides = yjsDoc.getArray('slides');
      if (ySlides.length === 0) {
        // Create initial slide
        const ySlide = new Y.Map();
        ySlide.set('id', '1');
        ySlide.set('elements', new Y.Array());
        ySlides.push([ySlide]);
      }
    });

    // Cleanup
    return () => {
      yjsProvider.off('sync', handleSync);
      yjsProvider.destroy();
      yjsDoc.destroy();
    };
  }, [documentId]);

  // Create undo manager for the document
  useEffect(() => {
    if (!doc) return;

    const ySlides = doc.getArray('slides');
    const undoManager = new Y.UndoManager(ySlides, {
      trackedOrigins: new Set([doc.clientID])
    });

    undoManagerRef.current = undoManager;

    return () => {
      undoManager.destroy();
    };
  }, [doc]);

  const undo = () => {
    if (undoManagerRef.current && undoManagerRef.current.canUndo()) {
      undoManagerRef.current.undo();
    }
  };

  const redo = () => {
    if (undoManagerRef.current && undoManagerRef.current.canRedo()) {
      undoManagerRef.current.redo();
    }
  };

  const canUndo = undoManagerRef.current?.canUndo() || false;
  const canRedo = undoManagerRef.current?.canRedo() || false;

  return {
    doc,
    provider,
    synced,
    undo,
    redo,
    canUndo,
    canRedo,
  };
}

