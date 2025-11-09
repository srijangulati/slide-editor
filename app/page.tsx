'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';

export default function Home() {
  const router = useRouter();
  const [documentId, setDocumentId] = useState('');

  const createNewDocument = () => {
    const newDocId = uuidv4();
    router.push(`/editor/${newDocId}`);
  };

  const openExistingDocument = () => {
    if (documentId.trim()) {
      router.push(`/editor/${documentId.trim()}`);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '20px',
      }}
    >
      <div
        style={{
          background: 'white',
          borderRadius: '12px',
          padding: '40px',
          maxWidth: '500px',
          width: '100%',
          boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
        }}
      >
        <h1
          style={{
            fontSize: '32px',
            fontWeight: '700',
            marginBottom: '12px',
            color: '#333',
            textAlign: 'center',
          }}
        >
          Collaborative Slide Editor
        </h1>
        
        <p
          style={{
            fontSize: '16px',
            color: '#666',
            marginBottom: '32px',
            textAlign: 'center',
          }}
        >
          Create presentations together in real-time
        </p>

        <div style={{ marginBottom: '24px' }}>
          <button
            onClick={createNewDocument}
            style={{
              width: '100%',
              padding: '16px',
              background: '#2196F3',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#1976D2')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#2196F3')}
          >
            Create New Document
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '24px',
          }}
        >
          <div style={{ flex: 1, height: '1px', background: '#ddd' }} />
          <span style={{ padding: '0 16px', color: '#999', fontSize: '14px' }}>OR</span>
          <div style={{ flex: 1, height: '1px', background: '#ddd' }} />
        </div>

        <div>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '600',
              color: '#333',
              marginBottom: '8px',
            }}
          >
            Open Existing Document
          </label>
          
          <input
            type="text"
            placeholder="Enter document ID"
            value={documentId}
            onChange={(e) => setDocumentId(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && openExistingDocument()}
            style={{
              width: '100%',
              padding: '12px',
              border: '2px solid #ddd',
              borderRadius: '8px',
              fontSize: '14px',
              marginBottom: '12px',
              outline: 'none',
              transition: 'border-color 0.2s',
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = '#2196F3')}
            onBlur={(e) => (e.currentTarget.style.borderColor = '#ddd')}
          />
          
          <button
            onClick={openExistingDocument}
            disabled={!documentId.trim()}
            style={{
              width: '100%',
              padding: '16px',
              background: documentId.trim() ? '#4CAF50' : '#e0e0e0',
              color: documentId.trim() ? 'white' : '#999',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: documentId.trim() ? 'pointer' : 'not-allowed',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) =>
              documentId.trim() && (e.currentTarget.style.background = '#45a049')
            }
            onMouseLeave={(e) =>
              documentId.trim() && (e.currentTarget.style.background = '#4CAF50')
            }
          >
            Open Document
          </button>
        </div>

        <div
          style={{
            marginTop: '32px',
            padding: '16px',
            background: '#f5f5f5',
            borderRadius: '8px',
          }}
        >
          <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
            Features:
          </h3>
          <ul style={{ fontSize: '13px', color: '#666', paddingLeft: '20px', margin: 0 }}>
            <li>Real-time collaboration with multiple users</li>
            <li>Add and edit text elements</li>
            <li>Undo/Redo scoped to your changes</li>
            <li>Share individual slides or entire presentations</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

