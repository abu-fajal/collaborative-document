# Collaborative Document Editor

A Google Docs-like collaborative document editor built with Next.js, TipTap editor, and local storage.

## 🚀 Features

- ✅ Rich text formatting (bold, italic, underline, headings, lists, etc.)
- ✅ Responsive design for desktop, tablet, and mobile
- ✅ Document creation, editing, and deletion
- ✅ Auto-save functionality with localStorage
- ✅ Export documents as HTML files
- ✅ Share document links
- ✅ Modern UI with Tailwind CSS and shadcn/ui
- ✅ Keyboard shortcuts support
- ✅ Undo/redo functionality
- ✅ Text alignment options

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Editor**: TipTap with StarterKit extensions
- **Styling**: Tailwind CSS, shadcn/ui components
- **Storage**: Browser localStorage
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18 or higher
- npm or yarn package manager

## 🚀 Getting Started

### 1. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

### 3. Open in Browser

Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

\`\`\`
├── app/
│   ├── editor/[id]/page.tsx    # Document editor page
│   ├── globals.css             # Global styles and TipTap editor styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Homepage with document list
├── components/
│   ├── editor/
│   │   ├── document-editor.tsx # Main editor component
│   │   └── toolbar.tsx         # Formatting toolbar
│   ├── ui/                     # shadcn/ui components
│   ├── collaboration-indicator.tsx # User status indicator
│   └── client-provider.tsx     # Client-side initialization
├── lib/
│   ├── storage.ts              # localStorage utilities
│   └── utils.ts                # Utility functions
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
\`\`\`

## 🎯 Usage

### Creating Documents
1. Enter a title in the "Create New Document" section
2. Click "Create Document" or press Enter
3. Click on any document card to start editing

### Rich Text Editing
- **Bold**: Ctrl/Cmd + B or toolbar button
- **Italic**: Ctrl/Cmd + I or toolbar button
- **Underline**: Ctrl/Cmd + U or toolbar button
- **Headings**: Use H1, H2, H3 buttons in toolbar
- **Lists**: Create bullet or numbered lists
- **Alignment**: Left, center, or right align text
- **Quotes**: Add blockquotes for emphasis
- **Undo/Redo**: Ctrl/Cmd + Z / Ctrl/Cmd + Y

### Document Management
- **Auto-save**: Documents save automatically every 30 seconds
- **Manual save**: Click the "Save" button
- **Export**: Download documents as HTML files
- **Share**: Copy document link to clipboard
- **Delete**: Hover over document cards and click trash icon

## 📱 Mobile Support

The editor is fully responsive with:
- Touch-optimized toolbar and buttons
- Mobile-friendly text editing
- Responsive document grid layout
- Proper viewport handling

## 💾 Data Storage

- All documents are stored in browser localStorage
- Data persists between browser sessions
- Sample documents are created on first visit
- Robust error handling for storage operations

## 🎨 Customization

### Adding New Formatting Options
Edit \`components/editor/toolbar.tsx\` to add new TipTap extensions and toolbar buttons.

### Styling Changes
Modify \`app/globals.css\` for editor styles and \`tailwind.config.ts\` for theme customization.

### Storage Backend
Replace \`lib/storage.ts\` functions to integrate with a database or API.

## 🔧 Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run start\` - Start production server
- \`npm run lint\` - Run ESLint

## 🌐 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

**Port already in use:**
\`\`\`bash
npx kill-port 3000
npm run dev
\`\`\`

**Dependencies not installing:**
\`\`\`bash
rm -rf node_modules package-lock.json
npm install
\`\`\`

**TypeScript errors:**
- Restart TypeScript server in VS Code: Ctrl+Shift+P → "TypeScript: Restart TS Server"

**Documents not saving:**
- Check browser console for localStorage errors
- Ensure you're not in private/incognito mode
\`\`\`
