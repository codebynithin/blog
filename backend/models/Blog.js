const mongoose = require('mongoose');

const BlogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: { id: String, name: String }, required: true },
    banner: { type: String },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Blog', BlogSchema);
