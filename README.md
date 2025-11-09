# Collaborative Slide Editor

# Demo



https://github.com/user-attachments/assets/8ed8f8b1-c5ca-43a7-9701-49be2a447684



A real-time collaborative slide editor built with Next.js, React, and YJS that allows multiple users to edit presentations simultaneously.

## Features

- **Real-time Collaboration**: Multiple users can edit the same slide simultaneously using YJS
- **Text Elements**: Add, edit, move, and delete text elements on slides
- **User-Scoped Undo/Redo**: Each user's undo/redo is scoped to their own changes
- **Sharing**: Share links to individual slides or entire presentations
- **Multi-Slide Support**: Create and manage multiple slides in a presentation
- **Drag and Drop**: Move text elements around the canvas
- **Inline Editing**: Double-click to edit text content

## Technical Stack

- **Frontend**: Next.js 14 with React 18
- **Real-time Collaboration**: YJS with WebSocket provider
- **Language**: TypeScript
- **Styling**: CSS-in-JS (inline styles)

## Getting Started

### Installation

```bash
npm install
```

### Development

**Option 1: Run both servers together (recommended)**

```bash
npm run dev:all
```

This will start both the WebSocket server (port 1234) and the Next.js dev server (port 3000).

**Option 2: Run servers separately**

Terminal 1 - Start the WebSocket server:
```bash
npm run dev:server
```

Terminal 2 - Start the Next.js dev server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## How to Use

### Creating a New Document

1. Visit the homepage
2. Click "Create New Document"
3. You'll be redirected to a new collaborative document

### Opening an Existing Document

1. Visit the homepage
2. Enter the document ID in the input field
3. Click "Open Document"

### Sharing

1. Click the "Share" button in the editor
2. Choose to share either:
   - **Current Slide**: Share a link to a specific slide
   - **All Slides**: Share a link to the entire presentation

### Adding Text Elements

1. Click the "+ Add Text" button in the toolbar
2. A new text element will appear on the canvas
3. Double-click the element to edit its content
4. Click and drag to move the element

### Navigation

- Use "Previous" and "Next" buttons to navigate between slides
- Click "+ New Slide" to add a new slide
- Click "Delete Slide" to remove the current slide (must have at least one slide)

### Undo/Redo

- Press `Cmd+Z` (Mac) or `Ctrl+Z` (Windows/Linux) to undo
- Press `Cmd+Shift+Z` or `Cmd+Y` (Mac) or `Ctrl+Y` (Windows/Linux) to redo
- Each user's undo/redo stack is independent and only affects their own changes

## Architecture

### YJS Integration

The application uses YJS for real-time collaboration:

- **Y.Doc**: The root document that contains all slide data
- **Y.Array**: Stores the list of slides
- **Y.Map**: Represents each slide and its elements
- **WebSocket Provider**: Synchronizes changes between users via WebSocket

### Data Structure

```typescript
Document (Y.Doc)
└── slides (Y.Array)
    └── Slide (Y.Map)
        ├── id: string
        └── elements (Y.Array)
            └── TextElement (Y.Map)
                ├── id: string
                ├── content: string
                ├── x: number
                ├── y: number
                ├── width: number
                ├── height: number
                ├── fontSize: number
                ├── fontWeight: string
                └── color: string
```

### Key Components

- **SlideEditor**: Main editor component with toolbar and navigation
- **SlideCanvas**: Canvas for rendering and editing slide elements
- **TextElement**: Individual text element with drag, edit, and delete functionality
- **useYjsDocument**: Custom hook for YJS document management and undo/redo

### Routing

- `/`: Home page for creating or opening documents
- `/editor/[documentId]`: Full presentation editor
- `/editor/[documentId]/[slideIndex]`: Single slide editor

## WebSocket Server

The application includes a local WebSocket server (`server.js`) that runs on port 1234.

**Configuration:**

You can customize the WebSocket URL by creating a `.env.local` file:

```bash
NEXT_PUBLIC_WS_URL=ws://localhost:1234
```

**For production deployment**, update the WebSocket URL to your deployed server:

```bash
NEXT_PUBLIC_WS_URL=wss://your-production-server.com
```

**Deploy the WebSocket server** separately using the same `server.js` file on any Node.js hosting platform (Heroku, Railway, AWS, etc.)

## Future Enhancements

- Image support
- Rich text formatting (bold, italic, underline)
- Shape elements (rectangles, circles, arrows)
- Presenter mode
- Slide templates
- Export to PDF
- Comments and annotations
- User presence indicators
- Slide thumbnails view

## License

MIT

