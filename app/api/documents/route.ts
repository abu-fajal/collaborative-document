import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { Document } from "@/lib/models/document"

export async function GET() {
  try {
    await connectToDatabase()
    const documents = await Document.find({}).sort({ updatedAt: -1 }).limit(50)

    return NextResponse.json(documents)
  } catch (error) {
    console.error("Error fetching documents:", error)
    return NextResponse.json({ error: "Failed to fetch documents" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase()
    const { title, content } = await request.json()

    const document = new Document({
      title: title || "Untitled Document",
      content: content || "",
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    await document.save()

    return NextResponse.json(document, { status: 201 })
  } catch (error) {
    console.error("Error creating document:", error)
    return NextResponse.json({ error: "Failed to create document" }, { status: 500 })
  }
}
