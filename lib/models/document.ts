import mongoose from "mongoose"

const DocumentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    default: "Untitled Document",
  },
  content: {
    type: String,
    default: "",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  activeUsers: {
    type: Number,
    default: 0,
  },
})

export const Document = mongoose.models.Document || mongoose.model("Document", DocumentSchema)
