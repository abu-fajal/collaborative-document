const express = require("express")
const http = require("http")
const socketIo = require("socket.io")
const cors = require("cors")

const app = express()
const server = http.createServer(app)
const io = socketIo(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
  },
})

app.use(cors())
app.use(express.json())

// Store active users per document
const documentUsers = new Map()

io.on("connection", (socket) => {
  console.log("User connected:", socket.id)

  socket.on("join-document", (documentId) => {
    socket.join(documentId)

    // Add user to document
    if (!documentUsers.has(documentId)) {
      documentUsers.set(documentId, new Set())
    }
    documentUsers.get(documentId).add(socket.id)

    // Broadcast updated user count
    const userCount = documentUsers.get(documentId).size
    io.to(documentId).emit("users-updated", Array.from(documentUsers.get(documentId)))

    console.log(`User ${socket.id} joined document ${documentId}. Total users: ${userCount}`)
  })

  socket.on("document-change", (data) => {
    // Broadcast changes to all other users in the document
    socket.to(data.documentId).emit("document-updated", {
      content: data.content,
      timestamp: data.timestamp,
      userId: socket.id,
    })
  })

  socket.on("title-change", (data) => {
    // Broadcast title changes to all other users in the document
    socket.to(data.documentId).emit("title-updated", {
      title: data.title,
      userId: socket.id,
    })
  })

  socket.on("document-saved", (documentId) => {
    // Broadcast save confirmation to all users in the document
    io.to(documentId).emit("document-saved")
  })

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id)

    // Remove user from all documents
    for (const [documentId, users] of documentUsers.entries()) {
      if (users.has(socket.id)) {
        users.delete(socket.id)

        // If no users left, remove the document entry
        if (users.size === 0) {
          documentUsers.delete(documentId)
        } else {
          // Broadcast updated user count
          io.to(documentId).emit("users-updated", Array.from(users))
        }
      }
    }
  })
})

const PORT = process.env.PORT || 3001

server.listen(PORT, () => {
  console.log(`Socket.io server running on port ${PORT}`)
})
