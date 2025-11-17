const express = require('express');
const router = express.Router({ mergeParams: true }); // mergeParams 允许访问父路由的 :postId
const { getComments, addComment } = require('../controllers/commentController');
const { protect } = require('../middleware/authMiddleware');

// 获取评论（公开）
router.get('/', getComments);

// 添加评论（需要登录）
router.post('/', protect, addComment);

module.exports = router;
