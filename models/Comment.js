// models/Comment.js
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  content: { type: String, required: true },          // 评论内容
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },  // 评论用户
  post: { type: mongoose.Schema.Types.ObjectId, ref: 'BlogPost', required: true }, // 所属博客
}, { timestamps: true });

module.exports = mongoose.model('Comment', commentSchema);
