'use client';

import { useState, useEffect } from 'react';
import * as Y from 'yjs';
import { v4 as uuidv4 } from 'uuid';
import TextElement from './TextElement';
import { TextElement as TextElementType } from '@/types/slide';

interface SlideCanvasProps {
  doc: Y.Doc;
  slideIndex: number;
}

export default function SlideCanvas({ doc, slideIndex }: SlideCanvasProps) {
  const [elements, setElements] = useState<TextElementType[]>([]);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [newElementId, setNewElementId] = useState<string | null>(null);

  useEffect(() => {
    if (!doc) return;

    const ySlides = doc.getArray('slides');
    
    const updateElements = () => {
      const ySlide = ySlides.get(slideIndex) as Y.Map<any>;
      if (!ySlide) return;

      const yElements = ySlide.get('elements') as Y.Array<Y.Map<any>>;
      if (!yElements) return;

      const elementsData: TextElementType[] = [];
      yElements.forEach((yElement) => {
        elementsData.push({
          id: yElement.get('id'),
          type: 'text',
          content: yElement.get('content'),
          x: yElement.get('x'),
          y: yElement.get('y'),
          width: yElement.get('width'),
          height: yElement.get('height'),
          fontSize: yElement.get('fontSize'),
          fontWeight: yElement.get('fontWeight'),
          color: yElement.get('color'),
        });
      });

      setElements(elementsData);
    };

    // Initial load
    updateElements();

    // Listen for changes (including deep changes to nested Y.Maps)
    const ySlide = ySlides.get(slideIndex) as Y.Map<any>;
    if (ySlide) {
      const yElements = ySlide.get('elements') as Y.Array<Y.Map<any>>;
      if (yElements) {
        yElements.observeDeep(updateElements);
        
        return () => {
          yElements.unobserveDeep(updateElements);
        };
      }
    }
  }, [doc, slideIndex]);

  const addTextElement = () => {
    const ySlides = doc.getArray('slides');
    const ySlide = ySlides.get(slideIndex) as Y.Map<any>;
    if (!ySlide) return;

    const yElements = ySlide.get('elements') as Y.Array<Y.Map<any>>;
    
    const newId = uuidv4();
    doc.transact(() => {
      const newElement = new Y.Map();
      newElement.set('id', newId);
      newElement.set('content', '');
      newElement.set('x', 100);
      newElement.set('y', 100);
      newElement.set('width', 200);
      newElement.set('height', 50);
      newElement.set('fontSize', 16);
      newElement.set('fontWeight', 'normal');
      newElement.set('color', '#000000');
      
      yElements.push([newElement]);
    }, doc.clientID);
    
    setSelectedElementId(newId);
    setNewElementId(newId);
    setTimeout(() => setNewElementId(null), 100);
  };

  const updateElement = (elementId: string, updates: Partial<TextElementType>) => {
    console.log({elementId, updates});
    const ySlides = doc.getArray('slides');
    const ySlide = ySlides.get(slideIndex) as Y.Map<any>;
    if (!ySlide) return;

    const yElements = ySlide.get('elements') as Y.Array<Y.Map<any>>;
    
    doc.transact(() => {
      for (let i = 0; i < yElements.length; i++) {
        const yElement = yElements.get(i) as Y.Map<any>;
        if (yElement.get('id') === elementId) {
          Object.entries(updates).forEach(([key, value]) => {
            yElement.set(key, value);
          });
          break;
        }
      }
    }, doc.clientID);
  };

  const deleteElement = (elementId: string) => {
    const ySlides = doc.getArray('slides');
    const ySlide = ySlides.get(slideIndex) as Y.Map<any>;
    if (!ySlide) return;

    const yElements = ySlide.get('elements') as Y.Array<Y.Map<any>>;
    
    doc.transact(() => {
      for (let i = 0; i < yElements.length; i++) {
        const yElement = yElements.get(i) as Y.Map<any>;
        if (yElement.get('id') === elementId) {
          yElements.delete(i, 1);
          break;
        }
      }
    }, doc.clientID);
    
    if (selectedElementId === elementId) {
      setSelectedElementId(null);
    }
  };

  const handleCanvasClick = () => {
    setSelectedElementId(null);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div
        style={{
          padding: '12px 20px',
          background: 'white',
          borderBottom: '1px solid #ddd',
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
        }}
      >
        <button
          onClick={addTextElement}
          style={{
            padding: '8px 16px',
            background: '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          + Add Text
        </button>
      </div>
      
      <div
        onClick={handleCanvasClick}
        style={{
          flex: 1,
          position: 'relative',
          background: '#fafafa',
          overflow: 'hidden',
        }}
      >
        {elements.map((element) => (
          <TextElement
            key={element.id}
            element={element}
            isSelected={selectedElementId === element.id}
            onSelect={() => setSelectedElementId(element.id)}
            onUpdate={(updates) => updateElement(element.id, updates)}
            onDelete={() => deleteElement(element.id)}
            autoFocus={newElementId === element.id}
          />
        ))}
      </div>
    </div>
  );
}

