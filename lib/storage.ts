export interface Document {
  body: any
  createElement(arg0: string): unknown
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
}

const STORAGE_KEY = "collaborative-documents"

// Get all documents from localStorage
export function getDocuments(): Document[] {
  if (typeof window === "undefined") return []

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error("Error loading documents:", error)
    return []
  }
}

// Get a specific document by ID
export function getDocument(id: string): Document | null {
  const documents = getDocuments()
  return documents.find((doc) => doc.id === id) || null
}

// Create a new document
export function createDocument(title: string): Document {
  const newDocument: Document = {
    id: generateId(),
    title: title || "Untitled Document",
    content: "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    body: undefined,
    createElement: function (arg0: string): unknown {
      throw new Error("Function not implemented.")
    }
  }

  const documents = getDocuments()
  documents.unshift(newDocument)
  saveDocuments(documents)

  return newDocument
}

// Update an existing document
export function updateDocument(id: string, updates: Partial<Document>): Document | null {
  const documents = getDocuments()
  const index = documents.findIndex((doc) => doc.id === id)

  if (index === -1) return null

  documents[index] = {
    ...documents[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }

  saveDocuments(documents)
  return documents[index]
}

// Delete a document
export function deleteDocument(id: string): boolean {
  const documents = getDocuments()
  const filteredDocuments = documents.filter((doc) => doc.id !== id)

  if (filteredDocuments.length === documents.length) return false

  saveDocuments(filteredDocuments)
  return true
}

// Save documents to localStorage
function saveDocuments(documents: Document[]): void {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(documents))
  } catch (error) {
    console.error("Error saving documents:", error)
  }
}

// Generate a unique ID
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// Initialize with sample documents if none exist
export function initializeSampleDocuments(): void {
  const existing = getDocuments()
  if (existing.length === 0) {
    const sampleDocs: Document[] = [
      {
        id: generateId(),
        title: "Welcome to the Document Editor",
        content: `<h1>Welcome to the Collaborative Document Editor!</h1>
        <p>This is a sample document to get you started. Here are some features you can try:</p>
        <ul>
          <li><strong>Rich text formatting</strong> - Bold, italic, underline</li>
          <li><em>Headings and lists</em> - Organize your content</li>
          <li>Text alignment options</li>
          <li>Auto-save functionality</li>
        </ul>
        <blockquote>
          <p>Start typing to see the editor in action!</p>
        </blockquote>
        <p>You can also try:</p>
        <ol>
          <li>Creating new documents from the homepage</li>
          <li>Using keyboard shortcuts like <code>Ctrl+B</code> for bold</li>
          <li>Exporting your documents as HTML files</li>
        </ol>`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        body: undefined,
        createElement: function (arg0: string): unknown {
          throw new Error("Function not implemented.")
        }
      },
      {
        id: generateId(),
        title: "Meeting Notes Template",
        content: `<h2>Meeting Notes</h2>
        <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
        <p><strong>Attendees:</strong></p>
        <ul>
          <li>Add attendee names here</li>
        </ul>
        <h3>Agenda</h3>
        <ol>
          <li>Topic 1</li>
          <li>Topic 2</li>
          <li>Topic 3</li>
        </ol>
        <h3>Action Items</h3>
        <ul>
          <li>[ ] Action item 1</li>
          <li>[ ] Action item 2</li>
        </ul>
        <h3>Notes</h3>
        <p>Add your meeting notes here...</p>`,
        createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
        updatedAt: new Date(Date.now() - 86400000).toISOString(),
        body: undefined,
        createElement: function (arg0: string): unknown {
          throw new Error("Function not implemented.")
        }
      },
      {
        id: generateId(),
        title: "Project Planning Document",
        content: `<h1>Project Planning Document</h1>
        <h2>Project Overview</h2>
        <p>Brief description of the project goals and objectives.</p>
        <h2>Timeline</h2>
        <ul>
          <li><strong>Phase 1:</strong> Planning and Design</li>
          <li><strong>Phase 2:</strong> Development</li>
          <li><strong>Phase 3:</strong> Testing and Deployment</li>
        </ul>
        <h2>Resources</h2>
        <p>List of required resources, team members, and tools.</p>
        <blockquote>
          <p>Remember to update this document as the project progresses.</p>
        </blockquote>`,
        createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
        updatedAt: new Date(Date.now() - 172800000).toISOString(),
        body: undefined,
        createElement: function (arg0: string): unknown {
          throw new Error("Function not implemented.")
        }
      },
    ]

    saveDocuments(sampleDocs)
  }
}
