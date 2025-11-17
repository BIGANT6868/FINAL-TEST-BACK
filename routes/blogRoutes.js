const express = require('express');
const router = express.Router();
const { getBlogs, getBlogById, createBlog, updateBlog, deleteBlog } = require('../controllers/blogController');
const { protect } = require('../middleware/authMiddleware');
const commentRoutes = require('./commentRoutes');

// 公共接口
router.get('/', getBlogs);
router.get('/:id', getBlogById);

// 受保护接口（需要登录）
router.post('/', protect, createBlog);
router.put('/:id', protect, updateBlog);
router.delete('/:id', protect, deleteBlog);

// 评论子路由
router.use('/:postId/comments', commentRoutes);

module.exports = router;
