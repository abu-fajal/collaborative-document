"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, FileText, Calendar, Users, Trash2 } from "lucide-react"
import Link from "next/link"
import { getDocuments, createDocument, deleteDocument, type Document } from "@/lib/storage"

export default function HomePage() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [newDocTitle, setNewDocTitle] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading delay
    setTimeout(() => {
      setDocuments(getDocuments())
      setLoading(false)
    }, 500)
  }, [])

  const handleCreateDocument = () => {
    if (!newDocTitle.trim()) return

    const newDoc = createDocument(newDocTitle)
    setDocuments([newDoc, ...documents])
    setNewDocTitle("")
  }

  const handleDeleteDocument = (e: React.MouseEvent, docId: string) => {
    e.preventDefault()
    e.stopPropagation()

    if (confirm("Are you sure you want to delete this document?")) {
      deleteDocument(docId)
      setDocuments(documents.filter((doc) => doc.id !== docId))
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Collaborative Document Editor</h1>
          <p className="text-gray-600">Create and edit documents with rich text formatting</p>
        </div>

        {/* Create New Document */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Create New Document
            </CardTitle>
            <CardDescription>Start a new document with rich text editing</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Input
                placeholder="Enter document title..."
                value={newDocTitle}
                onChange={(e) => setNewDocTitle(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleCreateDocument()}
                className="flex-1"
              />
              <Button onClick={handleCreateDocument} disabled={!newDocTitle.trim()}>
                Create Document
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Documents List */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))
          ) : documents.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No documents yet</h3>
              <p className="text-gray-600">Create your first document to get started</p>
            </div>
          ) : (
            documents.map((doc) => (
              <Link key={doc.id} href={`/editor/${doc.id}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full group">
                  <CardHeader>
                    <CardTitle className="flex items-start justify-between">
                      <span className="truncate pr-2">{doc.title}</span>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 p-0"
                          onClick={(e) => handleDeleteDocument(e, doc.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                        <FileText className="h-5 w-5 text-gray-400" />
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>Updated {formatDate(doc.updatedAt)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>{Math.floor(Math.random() * 3) + 1} active users</span>
                      </div>
                    </div>
                    <div className="mt-3 text-sm text-gray-500 line-clamp-2">
                      {doc.content ? doc.content.replace(/<[^>]*>/g, "").substring(0, 100) + "..." : "Empty document"}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
