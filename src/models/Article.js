const mongoose = require("mongoose")

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    authorRef: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    slug: { type: String, required: true, unique: true },
    published: { type: Boolean, default: false },
    tags: [String],
  },
  { timestamps: true },
)

module.exports = mongoose.model("Article", articleSchema)
