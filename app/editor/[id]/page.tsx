"use client"

import { useParams } from "next/navigation"
import DocumentEditor from "@/components/editor/document-editor"

export default function EditorPage() {
  const params = useParams()
  const documentId = params.id as string

  if (!documentId) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Document Not Found</h1>
          <p className="text-gray-600">The document you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <DocumentEditor documentId={documentId} />
    </div>
  )
}
