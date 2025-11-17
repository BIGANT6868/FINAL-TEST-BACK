// controllers/blogController.js
const BlogPost = require('../models/BlogPost');

// 获取所有博客
const getBlogs = async (req, res) => {
  const blogs = await BlogPost.find().populate('author', 'username email');
  res.json(blogs);
}

// 获取单个博客
const getBlogById = async (req, res) => {
  const blog = await BlogPost.findById(req.params.id).populate('author', 'username email');
  if (blog) {
    res.json(blog);
  } else {
    res.status(404).json({ message: '博客未找到' });
  }
}

// 创建博客
const createBlog = async (req, res) => {
  const { title, content, tags } = req.body;
  const blog = await BlogPost.create({
    title,
    content,
    tags,
    author: req.user._id // 需要用户登录
  });
  res.status(201).json(blog);
}

// 更新博客
const updateBlog = async (req, res) => {
  const blog = await BlogPost.findById(req.params.id);
  if (blog) {
    blog.title = req.body.title || blog.title;
    blog.content = req.body.content || blog.content;
    blog.tags = req.body.tags || blog.tags;
    const updatedBlog = await blog.save();
    res.json(updatedBlog);
  } else {
    res.status(404).json({ message: '博客未找到' });
  }
}

// 删除博客
const deleteBlog = async (req, res) => {
  const blog = await BlogPost.findById(req.params.id);
  if (blog) {
    await blog.remove();
    res.json({ message: '博客已删除' });
  } else {
    res.status(404).json({ message: '博客未找到' });
  }
}

module.exports = { getBlogs, getBlogById, createBlog, updateBlog, deleteBlog };
