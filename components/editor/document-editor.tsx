"use client"

import { useEffect, useState, useCallback } from "react"
import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Underline from "@tiptap/extension-underline"
import TextAlign from "@tiptap/extension-text-align"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Save, Download, Share } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Toolbar from "./toolbar"
import CollaborationIndicator from "../collaboration-indicator"
import { getDocument, updateDocument, type Document } from "@/lib/storage"

interface DocumentEditorProps {
  documentId: string
}

export default function DocumentEditor({ documentId }: DocumentEditorProps) {
  const router = useRouter()
  const [docData, setDocData] = useState<Document | null>(null) // renamed to avoid shadowing global document
  const [activeUsers] = useState<string[]>(["user1", "user2"])
  const [isConnected] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [title, setTitle] = useState("")
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [saveTimeoutId, setSaveTimeoutId] = useState<NodeJS.Timeout | null>(null)

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
    ],
    content: "",
    editorProps: {
      attributes: {
        class: "prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[500px] p-4",
      },
    },
    onUpdate: ({ editor }) => {
      setHasUnsavedChanges(true)
      if (saveTimeoutId) clearTimeout(saveTimeoutId)

      const timeout = setTimeout(() => {
        if (docData) {
          const content = editor.getHTML()
          const updatedDoc = { ...docData, content, updatedAt: new Date().toISOString() }
          updateDocument(documentId, updatedDoc)
          setDocData(updatedDoc)
          setHasUnsavedChanges(false)
        }
      }, 2000)

      setSaveTimeoutId(timeout)
    },
  })

  // Load document
  useEffect(() => {
    const doc = getDocument(documentId)
    if (doc) {
      setDocData(doc)
      setTitle(doc.title)
      if (editor) {
        editor.commands.setContent(doc.content || "")
      }
      setLastSaved(new Date(doc.updatedAt))
    } else {
      router.push("/")
    }
  }, [documentId, editor, router])

  const saveDocument = useCallback(() => {
    if (!editor || !docData) return

    setIsSaving(true)

    setTimeout(() => {
      const updatedDoc = {
        ...docData,
        title,
        content: editor.getHTML(),
        updatedAt: new Date().toISOString(),
      }

      updateDocument(documentId, updatedDoc)
      setDocData(updatedDoc)
      setLastSaved(new Date())
      setIsSaving(false)
      setHasUnsavedChanges(false)
    }, 1000)
  }, [editor, docData, documentId, title])

  // Auto-save every 30s
  useEffect(() => {
    const interval = setInterval(() => {
      if (editor && docData && hasUnsavedChanges && !isSaving) {
        saveDocument()
      }
    }, 30000)
    return () => clearInterval(interval)
  }, [saveDocument, editor, docData, hasUnsavedChanges, isSaving])

  const updateTitle = (newTitle: string) => {
    setTitle(newTitle)
    setHasUnsavedChanges(true)
    if (docData) {
      const updatedDoc = { ...docData, title: newTitle, updatedAt: new Date().toISOString() }
      updateDocument(documentId, updatedDoc)
      setDocData(updatedDoc)
    }
  }

  const exportDocument = () => {
    if (!editor || !docData) return
    const content = editor.getHTML()
    const blob = new Blob([content], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = window.document.createElement("a") // explicitly using window.document
    a.href = url
    a.download = `${title || "document"}.html`
    window.document.body.appendChild(a)
    a.click()
    window.document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const shareDocument = () => {
    const url = window.location.href
    if (navigator.share) {
      navigator.share({
        title: title || "Shared Document",
        url,
      })
    } else {
      navigator.clipboard.writeText(url)
      alert("Document link copied to clipboard!")
    }
  }

  if (!docData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b bg-white sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4 min-w-0 flex-1">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <Input
                value={title}
                onChange={(e) => updateTitle(e.target.value)}
                className="text-lg font-semibold border-none shadow-none p-0 h-auto focus-visible:ring-0 min-w-0"
                placeholder="Untitled Document"
              />
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              <CollaborationIndicator activeUsers={activeUsers} isConnected={isConnected} />

              <div className="flex items-center gap-2 text-sm text-gray-600">
                {isSaving ? (
                  <Badge variant="secondary">Saving...</Badge>
                ) : hasUnsavedChanges ? (
                  <Badge variant="outline">Unsaved changes</Badge>
                ) : lastSaved ? (
                  <span className="hidden sm:inline">Saved {lastSaved.toLocaleTimeString()}</span>
                ) : null}
              </div>

              <div className="flex items-center gap-2">
                <Button onClick={shareDocument} variant="outline" size="sm">
                  <Share className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button onClick={exportDocument} variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button onClick={saveDocument} disabled={isSaving} size="sm">
                  <Save className="h-4 w-4 mr-2" />
                  Save
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      {editor && <Toolbar editor={editor} />}

      {/* Editor */}
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white border rounded-lg shadow-sm min-h-[600px]">
            <EditorContent editor={editor} />
          </div>
        </div>
      </div>
    </div>
  )
}
