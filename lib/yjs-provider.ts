import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';

// Use local WebSocket server for development
// Make sure to run: npm run dev:server or npm run dev:all
const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:1234';

export function createYjsProvider(documentId: string) {
  const doc = new Y.Doc();
  
  // Create WebSocket provider
  const provider = new WebsocketProvider(WS_URL, documentId, doc);
  
  return { doc, provider };
}

