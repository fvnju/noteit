# NoteIt

A Notion-like note-taking app built with **React**, **BlockNote**, and **IndexedDB**.

## Features

| Feature            | Description                                             |
| ------------------ | ------------------------------------------------------- |
| 📝 Block Editor    | Notion-style BlockNote editor with rich text formatting |
| ⚡ Slash Commands  | Type `/` to insert headings, lists, and more            |
| 🔄 Drag & Drop     | Reorder blocks by dragging                              |
| 💾 Auto-save       | Changes saved automatically with debounce               |
| 📦 Offline Storage | IndexedDB persistence - works offline                   |
| 📂 Multiple Notes  | Create and manage unlimited notes                       |
| 🔍 Search          | Filter notes by title                                   |
| 🌙 Dark Mode       | Follows system preference                               |
| 📱 Responsive      | Collapsible sidebar on mobile                           |

## Getting Started

### Prerequisites

- Node.js 18+
- npm (or pnpm/yarn)

### Installation

```bash
# Clone the repository
git clone https://github.com/fvnju/noteit.git
cd noteit

# Install dependencies
npm install

# Start development server
npm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Tech Stack

- **React 19** - UI framework
- **BlockNote** - Block-based rich text editor
- **IndexedDB** (via `idb`) - Client-side storage
- **React Router** - Navigation
- **Vite** - Build tool

## Project Structure

```
src/
├── components/
│   ├── Layout.tsx       # App shell with sidebar
│   ├── Sidebar.tsx      # Note list & navigation
│   ├── NoteEditor.tsx   # BlockNote editor wrapper
│   └── EmptyState.tsx   # Empty state UI
├── hooks/
│   └── useNotes.ts      # Note CRUD operations
├── lib/
│   └── db.ts            # IndexedDB service
├── pages/
│   ├── HomePage.tsx     # Landing page
│   └── NotePage.tsx     # Note editing page
├── types/
│   └── note.ts          # TypeScript types
├── App.tsx              # Router setup
└── index.css            # Global styles
```

## Usage

1. **Create a note** - Click the `+` button in the sidebar
2. **Edit content** - Type in the editor, use `/` for block menu
3. **Rename** - Click the title to edit it
4. **Search** - Use the search box to filter notes
5. **Delete** - Hover over a note and click the trash icon
