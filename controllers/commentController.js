const Comment = require('../models/Comment');

// 获取某篇博客的所有评论
const getComments = async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId }).populate('author', 'username email');
  res.json(comments);
}

// 添加评论（需要登录）
const addComment = async (req, res) => {
  const { content } = req.body;

  const comment = await Comment.create({
    content,
    author: req.user._id,
    post: req.params.postId
  });

  res.status(201).json(comment);
}

module.exports = { getComments, addComment };
